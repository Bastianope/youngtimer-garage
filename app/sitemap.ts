import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/site";
import { getAllDossiers } from "@/lib/dossiers";
import { RECURRING_SERIES } from "@/lib/events/series";

// Régénéré au plus une fois par jour
export const revalidate = 86400;

type ModelRow = {
  slug: string;
  updated_at: string;
  car_makes: { slug: string } | { slug: string }[] | null;
};

type EventRow = { id: string; series_slug: string | null };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Client anonyme sans cookies : le sitemap ne lit que des données publiques
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/modeles`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/explorer`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/explorer/rassemblements`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/explorer/ressources`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/explorer/sp95`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/explorer/e85`, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/dossiers`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const dossierPages: MetadataRoute.Sitemap = getAllDossiers().map((dossier) => ({
    url: `${SITE_URL}/dossiers/${dossier.slug}`,
    lastModified: new Date(dossier.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const { data: models } = await supabase
    .from("car_models")
    .select("slug, updated_at, car_makes!inner(slug)")
    .not("published_at", "is", null);

  const modelPages: MetadataRoute.Sitemap = ((models ?? []) as ModelRow[]).flatMap((row) => {
    const make = Array.isArray(row.car_makes) ? row.car_makes[0] : row.car_makes;
    if (!make?.slug || !row.slug) return [];
    return [{
      url: `${SITE_URL}/modeles/${make.slug}/${row.slug}`,
      lastModified: new Date(row.updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }];
  });

  const today = new Date().toISOString().slice(0, 10);
  const { data: events } = await supabase
    .from("events")
    .select("id, series_slug")
    .eq("verification_status", "verifie")
    .gte("start_date", today);

  // Les dates d'un rendez-vous récurrent redirigent vers sa page fixe : seule celle-ci est listée
  const seriesPages: MetadataRoute.Sitemap = RECURRING_SERIES.map((series) => ({
    url: `${SITE_URL}/explorer/rassemblements/${series.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const eventPages: MetadataRoute.Sitemap = ((events ?? []) as EventRow[]).filter((row) => !row.series_slug).map((row) => ({
    url: `${SITE_URL}/explorer/rassemblements/${row.id}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...dossierPages, ...modelPages, ...seriesPages, ...eventPages];
}
