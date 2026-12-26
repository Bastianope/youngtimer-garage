import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import {
  getGenerationsForModel,
  getPublishedModelBySlug,
  getVersionsForGeneration,
} from "@/lib/queries/catalogue";
import { ModelFollowButton } from "@/components/models/model-follow-button";
import { ListingAlertButton } from "@/components/models/listing-alert-button";
import { MarketNotesSection } from "@/components/models/market-notes-section";
import { PartListingsSection } from "@/components/models/part-listings-section";
import { ModelForSaleSection } from "@/components/models/model-for-sale-section";
import { EstimatorSection } from "@/components/models/estimator-section";
import { ModelImageUpload } from "@/components/admin/model-image-upload";
import type { CarGeneration } from "@/types/catalogue";
import { modelSearchName } from "@/lib/model-title";
import { ModelDossiers } from "@/components/dossiers/model-dossiers";

type PageParams = { make: string; model: string };

const YOUNGTIMER_THRESHOLD_YEARS = 20;

function getYoungtimerStatus(generations: CarGeneration[]) {
  if (generations.length === 0) return null;

  const currentYear = new Date().getFullYear();

  const referenceYear = generations.reduce<number | null>((latest, generation) => {
    const generationReference = generation.year_end ?? (generation.year_start ? currentYear : null);
    if (generationReference === null) return latest;
    return latest === null ? generationReference : Math.max(latest, generationReference);
  }, null);

  if (referenceYear === null) return null;

  const age = currentYear - referenceYear;

  return {
    isYoungtimer: age >= YOUNGTIMER_THRESHOLD_YEARS,
    yearsUntil: YOUNGTIMER_THRESHOLD_YEARS - age,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { make, model: modelSlug } = await params;
  const model = await getPublishedModelBySlug(make, modelSlug);

  if (!model) {
    return { title: "Modèle introuvable — Youngtimer Garage" };
  }

  const fullName = `${model.car_makes?.name ?? ""} ${model.name}`.trim();
  const searchName = modelSearchName(model.car_makes?.name ?? "", model.name);
  const title = `${searchName} : prix, fiabilité, pièces | Youngtimer Garage`;
  const description = truncate(
    model.description ??
      `${searchName} : prix observés, fiabilité et points de vigilance à l'achat, versions, pièces et annonces. La fiche youngtimer sur Youngtimer Garage.`,
    160,
  );
  const url = `/modeles/${make}/${modelSlug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${searchName} — Youngtimer Garage`,
      description,
      url,
      images: model.cover_image_url ? [{ url: model.cover_image_url, alt: fullName }] : undefined,
    },
  };
}

function truncate(text: string, max: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export default async function ModelDetailPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { make, model: modelSlug } = await params;
  const model = await getPublishedModelBySlug(make, modelSlug);

  if (!model) {
    notFound();
  }

  const generations = await getGenerationsForModel(model.id);
  const versionsByGeneration = await Promise.all(
    generations.map((generation) => getVersionsForGeneration(generation.id)),
  );

  const youngtimerStatus = getYoungtimerStatus(generations);

  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  const isAuthenticated = Boolean(auth.user);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {model.cover_image_url ? (
        <figure className="mb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={model.cover_image_url}
            alt={`${model.car_makes?.name} ${model.name}`}
            className="h-64 w-full rounded-md object-cover"
          />
          {model.cover_image_credit ? (
            <figcaption className="mt-1 text-xs text-black/50">
              {model.cover_image_credit_url ? (
                <a
                  href={model.cover_image_credit_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2"
                >
                  {model.cover_image_credit}
                </a>
              ) : (
                model.cover_image_credit
              )}
            </figcaption>
          ) : null}
        </figure>
      ) : null}

      <div className="mt-4">
        <ModelFollowButton modelId={model.id} />
        <ListingAlertButton
          modelId={model.id}
          modelName={`${model.car_makes?.name ?? ""} ${model.name}`.trim()}
          path={`/modeles/${make}/${modelSlug}`}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-bold">
          {model.car_makes?.name} {model.name}
        </h1>
        {youngtimerStatus?.isYoungtimer ? (
          <span className="rounded-full border border-black/20 px-3 py-1 text-xs">
            Youngtimer
          </span>
        ) : null}
        {youngtimerStatus && !youngtimerStatus.isYoungtimer && youngtimerStatus.yearsUntil > 0 ? (
          <span className="rounded-full border border-black/20 px-3 py-1 text-xs text-black/60">
            Youngtimer dans {youngtimerStatus.yearsUntil} an{youngtimerStatus.yearsUntil > 1 ? "s" : ""}
          </span>
        ) : null}
      </div>

      {model.description ? (
        <p className="mt-3 text-black/70">{model.description}</p>
      ) : null}

      <ModelDossiers makeSlug={make} modelSlug={modelSlug} />

      {isAuthenticated ? (
        <div className="mt-6">
          <p className="mb-2 text-sm font-medium">Photo du modèle</p>
          <ModelImageUpload modelId={model.id} currentImageUrl={model.cover_image_url} />
        </div>
      ) : null}

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Versions</h2>
        <div className="mt-3 space-y-4">
          {generations.map((generation, index) => (
            <div key={generation.id}>
              <p className="font-medium">
                {generation.name}
                {generation.year_start
                  ? ` (${generation.year_start}${
                      generation.year_end ? `–${generation.year_end}` : ""
                    })`
                  : ""}
              </p>
              <ul className="mt-1 list-inside list-disc text-sm text-black/70">
                {versionsByGeneration[index].map((version) => (
                  <li key={version.id}>
                    {version.name}
                    {version.engine_description
                      ? ` — ${version.engine_description}`
                      : ""}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {generations.length === 0 ? (
            <p className="text-sm text-black/50">
              Aucune génération renseignée pour l&apos;instant.
            </p>
          ) : null}
        </div>
      </section>

<MarketNotesSection carModelId={model.id} />
<EstimatorSection makeSlug={make} modelSlug={modelSlug} title={`la ${model.car_makes?.name ?? ""} ${model.name}`.replace(/\s+/g, " ")} />
<ModelForSaleSection makeSlug={make} modelSlug={modelSlug} />
<PartListingsSection carModelId={model.id} makeSlug={make} modelSlug={modelSlug} partsSearchUrl={model.parts_search_url}
  makeName={model.car_makes?.name}
  modelName={model.name}
/>

{/* Sections réservées pour les phases suivantes : annonces, vidéos,
    pièces, guides, événements, professionnels, communauté. */}
    </div>
  );
}
