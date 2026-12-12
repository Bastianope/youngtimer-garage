// Stations françaises par carburant (SP95 E5, E85…), d'après les données ouvertes
// « Prix des carburants en France – Flux instantané v2 » (Licence Ouverte 2.0).
// Le flux officiel est mis à jour toutes les 10 minutes ; on le relit au plus une fois par heure.

export const SP95_DATASET_URL =
  "https://data.economie.gouv.fr/explore/dataset/prix-des-carburants-en-france-flux-instantane-v2/";

export const FUEL_DATASET_URL = SP95_DATASET_URL;

// Carburant cherché et carburant de comparaison (colonnes <code>_prix / <code>_maj du flux officiel)
export type FuelCode = "sp95" | "sp98" | "e10" | "e85";

function exportUrl(fuel: FuelCode, compare: FuelCode) {
  return (
    "https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2/exports/json?" +
    new URLSearchParams({
      select: `id,adresse,ville,cp,geom,${fuel}_prix,${fuel}_maj,${compare}_prix`,
      where: `${fuel}_prix is not null`,
    }).toString()
  );
}

// Un prix non mis à jour depuis plus de 30 jours signale une cuve qui n'est plus alimentée
const MAX_AGE_DAYS = 30;

// Tuple compact envoyé au navigateur : [lat, lon, prix du carburant, prix de comparaison ou 0, ville, code postal, adresse, date de mise à jour]
export type FuelStation = [number, number, number, number, string, string, string, string];
export type Sp95Station = FuelStation;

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

export function parseFuelStations(
  rows: RawRow[],
  fuel: FuelCode,
  compare: FuelCode,
  now: Date = new Date(),
): FuelStation[] {
  const minDate = now.getTime() - MAX_AGE_DAYS * 24 * 3600 * 1000;
  const stations: FuelStation[] = [];
  for (const row of rows) {
    const main = toNumber(row[`${fuel}_prix`]);
    // L'E85 descend sous 1 € : plancher à 0,30 €/l, plafond à 5 €/l contre les saisies aberrantes
    if (main === null || main < 0.3 || main > 5) continue;
    const rawDate = row[`${fuel}_maj`];
    const updatedAt = typeof rawDate === "string" ? rawDate : "";
    const updatedTime = Date.parse(updatedAt);
    if (!Number.isFinite(updatedTime) || updatedTime < minDate) continue;
    const coordinates = readCoordinates(row);
    if (!coordinates) continue;
    const other = toNumber(row[`${compare}_prix`]);
    stations.push([
      coordinates[0],
      coordinates[1],
      main,
      other !== null && other > 0.3 && other < 5 ? other : 0,
      String(row.ville ?? "").trim(),
      String(row.cp ?? "").trim(),
      String(row.adresse ?? "").trim(),
      updatedAt.slice(0, 10),
    ]);
  }
  return stations;
}

export function parseSp95Stations(rows: RawRow[], now: Date = new Date()): Sp95Station[] {
  return parseFuelStations(rows, "sp95", "sp98", now);
}

export async function getFuelStations(fuel: FuelCode, compare: FuelCode): Promise<FuelStation[] | null> {
  try {
    // Délai maximal : un serveur de données lent ne doit jamais bloquer le build ni la page
    const response = await fetch(exportUrl(fuel, compare), {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) return null;
    const rows = (await response.json()) as RawRow[];
    return Array.isArray(rows) ? parseFuelStations(rows, fuel, compare) : null;
  } catch {
    return null;
  }
}

export const getSp95Stations = () => getFuelStations("sp95", "sp98");
export const getE85Stations = () => getFuelStations("e85", "e10");
