import type { Metadata } from "next";
import Link from "next/link";
import { Sp95Finder } from "@/components/fuel/sp95-finder";
import { getSp95Stations, SP95_DATASET_URL } from "@/lib/fuel/sp95-stations";

// Données relues au plus une fois par heure (le flux officiel change toutes les 10 minutes)
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Où trouver du SP95 (E5) pour sa voiture ancienne : carte des stations | Youngtimer Garage",
  description:
    "Carte des stations-service françaises qui vendent encore du sans-plomb 95 E5, avec les prix à jour. Et ce qu'il faut savoir en Belgique et en Suisse pour les youngtimers non compatibles E10.",
  alternates: { canonical: "/explorer/sp95" },
};

export default async function Sp95Page() {
  const stations = await getSp95Stations();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm text-black/50">
        <Link href="/explorer" className="hover:underline">
          Explorer
        </Link>{" "}
        / Carburant
      </p>
      <h1 className="mt-2 text-2xl font-bold">Où trouver du SP95 (E5) pour sa voiture ancienne ?</h1>
      <p className="mt-4 leading-relaxed text-black/80">
        Depuis que le SP95-E10 est devenu l&apos;essence la plus vendue, de moins en moins de stations proposent encore
        le SP95 classique, limité à 5 % d&apos;éthanol. Or beaucoup de voitures d&apos;avant 2000 ne sont pas compatibles
        avec l&apos;E10 : l&apos;éthanol peut abîmer joints, durites et pompes d&apos;origine. Cette carte montre les
        stations françaises qui vendent encore du SP95 (E5), avec leur prix.
      </p>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">France : les stations qui vendent du SP95 (E5)</h2>
        {stations && stations.length > 0 ? (
          <Sp95Finder stations={stations} />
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
          <a href={SP95_DATASET_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
            Prix des carburants en France, ministère de l&apos;Économie
          </a>{" "}
          (Licence Ouverte 2.0), relues toutes les heures. Seules les stations dont le prix du SP95 a été mis à jour dans
          les 30 derniers jours sont affichées. Vérifie à la pompe : une station peut être en rupture.
        </p>
      </section>

      <section className="mt-8 rounded-md border border-black/10 bg-black/[0.02] p-5">
        <h2 className="text-lg font-semibold">Pas de SP95 près de chez toi ?</h2>
        <p className="mt-2 leading-relaxed text-black/80">
          Le <strong>SP98 vendu en France est aussi un E5</strong> : c&apos;est le carburant de repli pour une voiture non
          compatible E10, un peu plus cher mais disponible presque partout. Pour savoir si ta voiture accepte l&apos;E10,
          consulte la liste de compatibilité de son constructeur ou demande à son club.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">En Belgique : faire le plein de 98 E5</h2>
        <p className="mt-2 leading-relaxed text-black/80">
          L&apos;essence 95 E10 a remplacé l&apos;essence 95 en Belgique le 1er janvier 2017. Pour une voiture non
          compatible, la recommandation officielle est de rouler au <strong>98 (E5)</strong>, vendu dans toutes les
          stations. Un plein d&apos;E10 par erreur n&apos;est pas grave : il suffit de refaire les pleins suivants au 98.
          Il n&apos;existe pas de données ouvertes station par station, d&apos;où l&apos;absence de carte.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">En Suisse : le sans-plomb 95 est un E5</h2>
        <p className="mt-2 leading-relaxed text-black/80">
          En Suisse, le <strong>sans-plomb 95 standard contient au plus 5 % d&apos;éthanol</strong>, et le 95-E10 n&apos;y
          est pas vendu. Toutes les stations conviennent donc à une voiture ancienne. Attention seulement en revenant
          vers la France ou l&apos;Allemagne : si seule la pompe 95-E10 est disponible, le TCS conseille le 98.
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
            <Link href="/dossiers" className="underline underline-offset-2">
              Tous les dossiers : histoires de modèles et guides d&apos;achat
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-8 text-xs text-black/50">
        <h2 className="font-semibold text-black/60">Sources</h2>
        <ul className="mt-1 space-y-0.5">
          <li>
            <a href="https://www.rtbf.be/article/essence-e10-diesel-b7-les-carburants-changent-de-nom-que-mettre-dans-son-reservoir-10035166" target="_blank" rel="noopener noreferrer" className="underline">
              RTBF – Essence E10, Diesel B7 : que mettre dans son réservoir ?
            </a>
          </li>
          <li>
            <a href="https://news.belgium.be/fr/node/20195/pdf" target="_blank" rel="noopener noreferrer" className="underline">
              SPF Économie – Introduction de l&apos;essence 95 E10 (décembre 2016)
            </a>
          </li>
          <li>
            <a href="https://www.tcs.ch/fr/tests-conseils/conseils/environnement-mobilite/glossaire-carburants.php" target="_blank" rel="noopener noreferrer" className="underline">
              TCS – Glossaire des carburants
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
