import "server-only";
import { createClient } from "@/lib/supabase/server";
import { getCachedUser } from "@/lib/supabase/get-user";

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export type VehiclePrivacyLevel = "private" | "unlisted" | "public";

export type VehicleGenerationSearchResult = {
  generationId: string;
  generationName: string;
  modelId: string;
  modelName: string;
  makeName: string;
  slugMake: string;
  slugModel: string;
};

export type VehicleVersionOption = {
  id: string;
  name: string;
};

export type CreateVehicleInput = {
  generationId: string;
  versionId: string | null;
  vin: string | null;
  chassisNumber: string | null;
  modelYear: number | null;
  mileageKm: number | null;
  privacyLevel: VehiclePrivacyLevel;
};

export type UpdateVehicleInput = {
  generationId: string;
  versionId: string | null;
  vin: string | null;
  chassisNumber: string | null;
  modelYear: number | null;
  mileageKm: number | null;
  privacyLevel: VehiclePrivacyLevel;
  purchasePriceAmount: number | null;
  purchaseDate: string | null;
  description: string | null;
};

export type VehicleWithModel = {
  id: string;
  generationId: string;
  versionId: string | null;
  vin: string | null;
  chassisNumber: string | null;
  modelYear: number | null;
  mileageKm: number | null;
  privacyLevel: VehiclePrivacyLevel;
  createdAt: string;
  purchasePriceAmount: number | null;
  purchaseDate: string | null;
  description: string | null;
  options: string | null;
  generationName: string;
  modelName: string;
  makeName: string;
  slugMake: string;
  slugModel: string;
  carModelId: string;
  partsSearchUrl: string | null;
  vehicleType: "car" | "van";
  annualMileageKm: number | null;
  mileageRecordedAt: string | null;
};

type PublishedGenerationRow = {
  id: string;
  name: string;
  car_models: {
    id: string;
    name: string;
    slug: string;
    car_makes: { name: string; slug: string };
  };
};

type PrivateIdentifiersRow = { vin: string | null; chassis_number: string | null };

type VehicleRow = {
  id: string;
  // Infos privées (RLS : propriétaire seul) ; null pour un visiteur ou sans saisie
  vehicle_private_details: PrivateIdentifiersRow | PrivateIdentifiersRow[] | null;
  model_year: number | null;
  mileage_km: number | null;
  privacy_level: VehiclePrivacyLevel;
  created_at: string;
  purchase_price_amount: number | null;
  purchase_date: string | null;
  description: string | null;
  options: string | null;
  version_id: string | null;
  vehicle_type: string | null;
  annual_mileage_km: number | null;
  mileage_recorded_at: string | null;
  car_generations: {
    id: string;
    name: string;
    car_models: {
      id: string;
      name: string;
      slug: string;
      parts_search_url: string | null;
      car_makes: { name: string; slug: string };
    };
  };
};

const VEHICLE_SELECT =
  "id, vehicle_private_details(vin, chassis_number), model_year, mileage_km, privacy_level, created_at, purchase_price_amount, purchase_date, description, options, version_id, vehicle_type, annual_mileage_km, mileage_recorded_at, car_generations!inner(id, name, car_models!inner(id, name, slug, parts_search_url, car_makes!inner(name, slug)))";

// VIN et numéro de châssis : rangés dans vehicle_private_details, lisible par le seul propriétaire
async function savePrivateIdentifiers(
  supabase: Awaited<ReturnType<typeof createClient>>,
  vehicleId: string,
  vin: string | null,
  chassisNumber: string | null,
  createEmpty: boolean,
): Promise<void> {
  if (!createEmpty && vin === null && chassisNumber === null) return;
  const { error } = await supabase
    .from("vehicle_private_details")
    .upsert({ vehicle_id: vehicleId, vin, chassis_number: chassisNumber }, { onConflict: "vehicle_id" });
  if (error) throw error;
}

function mapGenerationRow(row: PublishedGenerationRow): VehicleGenerationSearchResult {
  return {
    generationId: row.id,
    generationName: row.name,
    modelId: row.car_models.id,
    modelName: row.car_models.name,
    makeName: row.car_models.car_makes.name,
    slugMake: row.car_models.car_makes.slug,
    slugModel: row.car_models.slug,
  };
}

function mapVehicleRow(row: VehicleRow): VehicleWithModel {
  const privateRow = Array.isArray(row.vehicle_private_details)
    ? row.vehicle_private_details[0] ?? null
    : row.vehicle_private_details;
  return {
    id: row.id,
    generationId: row.car_generations.id,
    versionId: row.version_id,
    vin: privateRow?.vin ?? null,
    chassisNumber: privateRow?.chassis_number ?? null,
    modelYear: row.model_year,
    mileageKm: row.mileage_km,
    privacyLevel: row.privacy_level,
    createdAt: row.created_at,
    purchasePriceAmount: row.purchase_price_amount,
    purchaseDate: row.purchase_date,
    description: row.description,
    options: row.options,
    generationName: row.car_generations.name,
    modelName: row.car_generations.car_models.name,
    makeName: row.car_generations.car_models.car_makes.name,
    slugMake: row.car_generations.car_models.car_makes.slug,
    slugModel: row.car_generations.car_models.slug,
    carModelId: row.car_generations.car_models.id,
    partsSearchUrl: row.car_generations.car_models.parts_search_url ?? null,
    vehicleType: row.vehicle_type === "van" ? "van" : "car",
    annualMileageKm: row.annual_mileage_km,
    mileageRecordedAt: row.mileage_recorded_at,
  };
}

export async function searchPublishedGenerations(q: string): Promise<VehicleGenerationSearchResult[]> {
  if (!q || q.trim().length < 2) return [];

  const supabase = await createClient();
  const term = q.trim();
  const baseSelect =
    "id, name, car_models!inner(id, name, slug, published_at, car_makes!inner(name, slug))";

  const [byModelName, byMakeName] = await Promise.all([
    supabase
      .from("car_generations")
      .select(baseSelect)
      .not("car_models.published_at", "is", null)
      .ilike("car_models.name", `%${term}%`)
      .limit(20),
    supabase
      .from("car_generations")
      .select(baseSelect)
      .not("car_models.published_at", "is", null)
      .ilike("car_models.car_makes.name", `%${term}%`)
      .limit(20),
  ]);

  if (byModelName.error) throw byModelName.error;
  if (byMakeName.error) throw byMakeName.error;

  const merged = new Map<string, PublishedGenerationRow>();
  for (const row of [
    ...((byModelName.data ?? []) as unknown as PublishedGenerationRow[]),
    ...((byMakeName.data ?? []) as unknown as PublishedGenerationRow[]),
  ]) {
    merged.set(row.id, row);
  }

  return Array.from(merged.values()).map(mapGenerationRow);
}

export async function getVersionsForGenerationOptions(generationId: string): Promise<VehicleVersionOption[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("car_versions")
    .select("id, name")
    .eq("generation_id", generationId)
    .order("name", { ascending: true });

  if (error) throw error;
  return (data ?? []).map((row) => ({ id: row.id, name: row.name }));
}

export async function createVehicleWithOwnership(input: CreateVehicleInput): Promise<string> {
  const supabase = await createClient();

  const { data: userData, error: userError } = await getCachedUser();
  if (userError || !userData.user) throw new Error("Utilisateur non authentifié");

  const { data: vehicle, error: vehicleError } = await supabase
    .from("vehicles")
    .insert({
      generation_id: input.generationId,
      version_id: input.versionId,
      model_year: input.modelYear,
      mileage_km: input.mileageKm,
      mileage_recorded_at: input.mileageKm !== null ? today() : null,
      privacy_level: input.privacyLevel,
    })
    .select("id")
    .single();

  if (vehicleError || !vehicle) throw vehicleError ?? new Error("Création du véhicule échouée");

  const { error: ownershipError } = await supabase.from("vehicle_ownerships").insert({
    vehicle_id: vehicle.id,
    user_id: userData.user.id,
    is_current: true,
    started_at: new Date().toISOString().slice(0, 10),
  });

  if (ownershipError) throw ownershipError;

  await savePrivateIdentifiers(supabase, vehicle.id as string, input.vin, input.chassisNumber, false);

  return vehicle.id as string;
}

export async function updateVehicle(vehicleId: string, input: UpdateVehicleInput): Promise<void> {
  const supabase = await createClient();

  const { data: userData, error: userError } = await getCachedUser();
  if (userError || !userData.user) throw new Error("Utilisateur non authentifié");

  // Le relevé n'est daté que si le kilométrage change (sinon l'estimation serait faussée)
  const { data: current } = await supabase.from("vehicles").select("mileage_km").eq("id", vehicleId).maybeSingle();
  const mileageChanged = input.mileageKm !== null && input.mileageKm !== (current?.mileage_km ?? null);

  const { data, error } = await supabase
    .from("vehicles")
    .update({
      ...(mileageChanged ? { mileage_recorded_at: today() } : {}),
      generation_id: input.generationId,
      version_id: input.versionId,
      model_year: input.modelYear,
      mileage_km: input.mileageKm,
      privacy_level: input.privacyLevel,
      purchase_price_amount: input.purchasePriceAmount,
      purchase_date: input.purchaseDate,
      description: input.description,
    })
    .eq("id", vehicleId)
    .eq("current_owner_user_id", userData.user.id)
    .select("id")
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error("Véhicule introuvable ou non autorisé.");

  await savePrivateIdentifiers(supabase, vehicleId, input.vin, input.chassisNumber, true);
}

export async function getVehiclesForCurrentOwner(): Promise<VehicleWithModel[]> {
  const supabase = await createClient();

  const { data: userData } = await getCachedUser();
  if (!userData.user) return [];

  const { data, error } = await supabase
    .from("vehicles")
    .select(VEHICLE_SELECT)
    .eq("current_owner_user_id", userData.user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  if (!data) return [];

  return (data as unknown as VehicleRow[]).map(mapVehicleRow);
}

export async function getVehicleByIdForOwner(vehicleId: string): Promise<VehicleWithModel | null> {
  const supabase = await createClient();

  const { data: userData } = await getCachedUser();
  if (!userData.user) return null;

  const { data, error } = await supabase
    .from("vehicles")
    .select(VEHICLE_SELECT)
    .eq("id", vehicleId)
    .eq("current_owner_user_id", userData.user.id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return mapVehicleRow(data as unknown as VehicleRow);
}

export async function getVehicleByIdPublic(vehicleId: string): Promise<VehicleWithModel | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("vehicles")
    .select(VEHICLE_SELECT)
    .eq("id", vehicleId)
    .eq("privacy_level", "public")
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return mapVehicleRow(data as unknown as VehicleRow);
}

export type CreateOwnedVehicleInput = CreateVehicleInput & {
  purchasePriceAmount: number | null;
  purchaseDate: string | null;
  description: string | null;
};

export async function createOwnedVehicleAndGarageItem(input: CreateOwnedVehicleInput): Promise<string> {
  const supabase = await createClient();

  const { data: userData, error: userError } = await getCachedUser();
  if (userError || !userData.user) throw new Error("Utilisateur non authentifié");

  const { data: generation, error: generationError } = await supabase
    .from("car_generations")
    .select("model_id")
    .eq("id", input.generationId)
    .single();

  if (generationError || !generation) throw new Error("Génération introuvable.");

  const vehicleId = crypto.randomUUID();

  const { error: vehicleError } = await supabase
    .from("vehicles")
    .insert({
      id: vehicleId,
      generation_id: input.generationId,
      version_id: input.versionId,
      model_year: input.modelYear,
      mileage_km: input.mileageKm,
      mileage_recorded_at: input.mileageKm !== null ? today() : null,
      privacy_level: input.privacyLevel,
      purchase_price_amount: input.purchasePriceAmount,
      purchase_date: input.purchaseDate,
      description: input.description,
    });

  if (vehicleError) throw vehicleError;

  const { error: ownershipError } = await supabase.from("vehicle_ownerships").insert({
    vehicle_id: vehicleId,
    user_id: userData.user.id,
    is_current: true,
    started_at: input.purchaseDate || new Date().toISOString().slice(0, 10),
  });

  if (ownershipError) throw ownershipError;

  const { error: garageItemError } = await supabase.from("garage_items").insert({
    user_id: userData.user.id,
    model_id: generation.model_id,
    vehicle_id: vehicleId,
    status: "owned",
  });

  if (garageItemError) throw garageItemError;

  await savePrivateIdentifiers(supabase, vehicleId, input.vin, input.chassisNumber, false);

  return vehicleId;
}
function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export type ProposeVehicleModelInput = {
  makeName: string;
  modelName: string;
  generationName: string;
  yearStart: number | null;
  yearEnd: number | null;
  bodyType: string | null;
};

export async function proposeVehicleModel(
  input: ProposeVehicleModelInput
): Promise<VehicleGenerationSearchResult> {
  const supabase = await createClient();

  const { data: userData, error: userError } = await getCachedUser();
  if (userError || !userData.user) throw new Error("Utilisateur non authentifié");

  const makeSlug = slugify(input.makeName);
  const modelSlug = slugify(input.modelName);
  if (!makeSlug || !modelSlug) throw new Error("Marque et modèle requis");

  // 1. Marque : réutiliser si elle existe déjà, sinon créer
  let makeId: string;
  let makeNameFinal = input.makeName.trim();

  const { data: existingMake } = await supabase
    .from("car_makes")
    .select("id, name")
    .eq("slug", makeSlug)
    .maybeSingle();

  if (existingMake) {
    makeId = existingMake.id;
    makeNameFinal = existingMake.name;
  } else {
    const { data: newMake, error: makeError } = await supabase
      .from("car_makes")
      .insert({ name: makeNameFinal, slug: makeSlug, created_by: userData.user.id })
      .select("id")
      .single();

    if (makeError || !newMake) throw makeError ?? new Error("Création de la marque échouée");
    makeId = newMake.id;
  }

  // 2. Modèle : réutiliser si il existe déjà pour cette marque, sinon créer publié + "unverified"
  let modelId: string;
  let modelNameFinal = input.modelName.trim();
  let modelSlugFinal = modelSlug;

  const { data: existingModel } = await supabase
    .from("car_models")
    .select("id, name, slug")
    .eq("make_id", makeId)
    .eq("slug", modelSlug)
    .maybeSingle();

  if (existingModel) {
    modelId = existingModel.id;
    modelNameFinal = existingModel.name;
    modelSlugFinal = existingModel.slug;
  } else {
    const { data: newModel, error: modelError } = await supabase
      .from("car_models")
      .insert({
        make_id: makeId,
        name: modelNameFinal,
        slug: modelSlug,
        source_type: "user_submitted",
        verification_status: "unverified",
        published_at: new Date().toISOString(),
        created_by: userData.user.id,
      })
      .select("id, slug")
      .single();

    if (modelError || !newModel) throw modelError ?? new Error("Création du modèle échouée");
    modelId = newModel.id;
    modelSlugFinal = newModel.slug;
  }

  // 3. Génération : réutiliser si le même nom existe déjà pour ce modèle, sinon créer
  const generationName = input.generationName.trim() || "Génération non précisée";

  const { data: existingGeneration } = await supabase
    .from("car_generations")
    .select("id, name")
    .eq("model_id", modelId)
    .ilike("name", generationName)
    .maybeSingle();

  let generationId: string;
  let generationNameFinal = generationName;

  if (existingGeneration) {
    generationId = existingGeneration.id;
    generationNameFinal = existingGeneration.name;
  } else {
    const { data: newGeneration, error: generationError } = await supabase
      .from("car_generations")
      .insert({
        model_id: modelId,
        name: generationName,
        year_start: input.yearStart,
        year_end: input.yearEnd,
        body_type: input.bodyType,
        created_by: userData.user.id,
      })
      .select("id")
      .single();

    if (generationError || !newGeneration)
      throw generationError ?? new Error("Création de la génération échouée");
    generationId = newGeneration.id;
  }

  return {
    generationId,
    generationName: generationNameFinal,
    modelId,
    modelName: modelNameFinal,
    makeName: makeNameFinal,
    slugMake: makeSlug,
    slugModel: modelSlugFinal,
  };
}