import type { Metadata } from "next";
import Link from "next/link";
import { Sp95Finder } from "@/components/fuel/sp95-finder";
import { E85_LABELS } from "@/lib/fuel/labels";
import { FUEL_DATASET_URL, getE85Stations } from "@/lib/fuel/sp95-stations";

// Données relues au plus une fois par heure (le flux officiel change toutes les 10 minutes)
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Carte des stations E85 (superéthanol) en France, avec les prix | Youngtimer Garage",
  description:
    "Toutes les stations-service françaises qui vendent du superéthanol E85, avec le prix à jour et l'écart avec le SP95-E10. Et ce qu'il faut savoir avant de rouler à l'E85 avec une youngtimer.",
  alternates: { canonical: "/explorer/e85" },
};

function median(values: number[]) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

const euros = (value: number) => `${value.toFixed(2).replace(".", ",")} €`;

export default async function E85Page() {
  const stations = await getE85Stations();
  const e85 = median((stations ?? []).map((s) => s[2]));
  // Écart calculé sur les seules stations qui vendent les deux carburants
  const both = (stations ?? []).filter((s) => s[3] > 0);
  const e10 = median(both.map((s) => s[3]));
  const e85Both = median(both.map((s) => s[2]));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm text-black/50">
        <Link href="/explorer" className="hover:underline">
          Explorer
        </Link>{" "}
        / Carburant
      </p>
      <h1 className="mt-2 text-2xl font-bold">Où faire le plein d&apos;E85 (superéthanol) ?</h1>
      <p className="mt-4 leading-relaxed text-black/80">
        Le superéthanol E85 contient jusqu&apos;à 85 % d&apos;éthanol et coûte bien moins cher que l&apos;essence, mais
        toutes les stations n&apos;en vendent pas. Cette carte montre les stations françaises qui en proposent, avec le prix
        à jour et, quand la station le vend aussi, celui du SP95-E10 pour comparer.
      </p>

      {e85 !== null && (
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-black/10 p-4">
            <p className="text-2xl font-bold">{stations!.length.toLocaleString("fr-FR")}</p>
            <p className="text-sm text-black/60">stations vendent de l&apos;E85</p>
          </div>
          <div className="rounded-md border border-black/10 p-4">
            <p className="text-2xl font-bold">{euros(e85)}</p>
            <p className="text-sm text-black/60">prix médian du litre d&apos;E85</p>
          </div>
          {e10 !== null && e85Both !== null && (
            <div className="rounded-md border border-black/10 p-4">
              <p className="text-2xl font-bold">− {euros(e10 - e85Both)}</p>
              <p className="text-sm text-black/60">par litre face au SP95-E10, dans les mêmes stations</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 rounded-md border border-[#B8860B]/40 bg-[#B8860B]/10 p-4 text-sm leading-relaxed text-black/80">
        <strong>Avant de faire le plein :</strong> l&apos;E85 est réservé aux voitures flexfuel d&apos;origine et à celles
        équipées d&apos;un boîtier homologué, avec carte grise modifiée. Une voiture d&apos;avant 2001 ou à carburateur ne
        peut pas être convertie légalement.{" "}
        <Link href="/dossiers/conversion-e85-superethanol-youngtimer" className="font-semibold underline underline-offset-2">
          Lire notre dossier sur la conversion à l&apos;E85
        </Link>
        .
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">France : les stations qui vendent de l&apos;E85</h2>
        {stations && stations.length > 0 ? (
          <Sp95Finder stations={stations} labels={E85_LABELS} />
        ) : (
          <p className="rounded-md border border-black/10 p-4 text-sm text-black/70">
            Les données des stations sont momentanément indisponibles. Réessaie dans quelques minutes, ou consulte
            directement le site officiel{" "}
            <a href="https://www.prix-carburants.gouv.fr/" target="_blank" rel="noopener noreferrer" className="underline">
              prix-carburants.gouv.fr
            </a>
            .
          </p>
        )}
        <p className="mt-3 text-xs text-black/50">
          Données :{" "}
          <a href={FUEL_DATASET_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            Prix des carburants en France, ministère de l&apos;Économie
          </a>{" "}
          (Licence Ouverte 2.0), relues toutes les heures. Seules les stations dont le prix de l&apos;E85 a été mis à jour
          dans les 30 derniers jours sont affichées. Vérifie à la pompe : une station peut être en rupture.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">À lire aussi</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-black/80">
          <li>
            <Link href="/dossiers/conversion-e85-superethanol-youngtimer" className="underline underline-offset-2">
              Passer à l&apos;E85 : conversion au superéthanol et cas des youngtimers
            </Link>
          </li>
          <li>
            <Link href="/explorer/sp95" className="underline underline-offset-2">
              Où trouver du SP95 (E5) pour une voiture non compatible E10
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
