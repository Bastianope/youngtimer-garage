// Stations françaises qui vendent encore du SP95 (E5), d'après les données ouvertes
// « Prix des carburants en France – Flux instantané v2 » (Licence Ouverte 2.0).
// Le flux officiel est mis à jour toutes les 10 minutes ; on le relit au plus une fois par heure.

export const SP95_DATASET_URL =
  "https://data.economie.gouv.fr/explore/dataset/prix-des-carburants-en-france-flux-instantane-v2/";

const EXPORT_URL =
  "https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2/exports/json?" +
  new URLSearchParams({
    select: "id,adresse,ville,cp,geom,sp95_prix,sp95_maj,sp98_prix",
    where: "sp95_prix is not null",
  }).toString();

// Un prix SP95 non mis à jour depuis plus de 30 jours signale une cuve qui n'est plus alimentée
const MAX_AGE_DAYS = 30;

// Tuple compact envoyé au navigateur : [lat, lon, prix SP95, prix SP98 ou 0, ville, code postal, adresse, date de mise à jour]
export type Sp95Station = [number, number, number, number, string, string, string, string];

type RawRow = Record<string, unknown>;

function toNumber(value: unknown): number | null {
  const n = typeof value === "string" ? Number(value.replace(",", ".")) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : null;
}

function readCoordinates(row: RawRow): [number, number] | null {
  const geom = row.geom as { lat?: unknown; lon?: unknown } | null | undefined;
  let lat = toNumber(geom?.lat);
  let lon = toNumber(geom?.lon);
  // Format historique : coordonnées multipliées par 100 000
  if (lat === null || lon === null) {
    lat = toNumber(row.latitude);
    lon = toNumber(row.longitude);
    if (lat !== null && lon !== null && Math.abs(lat) > 90) {
      lat /= 100000;
      lon /= 100000;
    }
  }
  if (lat === null || lon === null) return null;
  // France métropolitaine, Corse et outre-mer : on écarte seulement les coordonnées absurdes
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180 || (lat === 0 && lon === 0)) return null;
  return [Math.round(lat * 1e5) / 1e5, Math.round(lon * 1e5) / 1e5];
}

export function parseSp95Stations(rows: RawRow[], now: Date = new Date()): Sp95Station[] {
  const minDate = now.getTime() - MAX_AGE_DAYS * 24 * 3600 * 1000;
  const stations: Sp95Station[] = [];
  for (const row of rows) {
    const sp95 = toNumber(row.sp95_prix);
    if (sp95 === null || sp95 < 0.5 || sp95 > 5) continue;
    const updatedAt = typeof row.sp95_maj === "string" ? row.sp95_maj : "";
    const updatedTime = Date.parse(updatedAt);
    if (!Number.isFinite(updatedTime) || updatedTime < minDate) continue;
    const coordinates = readCoordinates(row);
    if (!coordinates) continue;
    const sp98 = toNumber(row.sp98_prix);
    stations.push([
      coordinates[0],
      coordinates[1],
      sp95,
      sp98 !== null && sp98 > 0.5 && sp98 < 5 ? sp98 : 0,
      String(row.ville ?? "").trim(),
      String(row.cp ?? "").trim(),
      String(row.adresse ?? "").trim(),
      updatedAt.slice(0, 10),
    ]);
  }
  return stations;
}

export async function getSp95Stations(): Promise<Sp95Station[] | null> {
  try {
    // Délai maximal : un serveur de données lent ne doit jamais bloquer le build ni la page
    const response = await fetch(EXPORT_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) return null;
    const rows = (await response.json()) as RawRow[];
    return Array.isArray(rows) ? parseSp95Stations(rows) : null;
  } catch {
    return null;
  }
}
