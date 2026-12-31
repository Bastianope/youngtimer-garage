import "server-only";
import { createClient } from "@/lib/supabase/server";
import { getCachedUser } from "@/lib/supabase/get-user";

// Infos privées d'un véhicule, visibles par son propriétaire seul (RLS de vehicle_private_details).
export type VehiclePrivateDetails = {
  licensePlate: string | null;
  tireSizeFront: string | null;
  tireSizeRear: string | null;
  tirePressureFront: number | null;
  tirePressureRear: number | null;
  engineOil: string | null;
};

export const EMPTY_PRIVATE_DETAILS: VehiclePrivateDetails = {
  licensePlate: null,
  tireSizeFront: null,
  tireSizeRear: null,
  tirePressureFront: null,
  tirePressureRear: null,
  engineOil: null,
};

export function hasPrivateDetails(details: VehiclePrivateDetails): boolean {
  return Object.values(details).some((value) => value !== null);
}

// Plaque au format français « AB-123-CD » quand c'est possible, sinon telle que saisie (en majuscules)
export function normalizeLicensePlate(raw: string): string | null {
  const compact = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!compact) return null;
  const siv = compact.match(/^([A-Z]{2})(\d{3})([A-Z]{2})$/);
  if (siv) return `${siv[1]}-${siv[2]}-${siv[3]}`;
  return raw.trim().toUpperCase().slice(0, 20);
}

// Dimension de pneu saisie librement : « 205/55r16 91v » devient « 205/55 R16 91V »
export function normalizeTireSize(raw: string): string | null {
  const value = raw.trim().toUpperCase().replace(/\s+/g, " ");
  if (!value) return null;
  const match = value.match(/^(\d{3})\s*\/\s*(\d{2})\s*(Z?R)\s*(\d{2})(?:\s*(\d{2,3}[A-Z]))?$/);
  if (match) return `${match[1]}/${match[2]} ${match[3]}${match[4]}${match[5] ? ` ${match[5]}` : ""}`;
  return value.slice(0, 40);
}

export function parseTirePressure(raw: string): number | null {
  const value = Number(raw.trim().replace(",", "."));
  if (!raw.trim() || !Number.isFinite(value) || value < 0.5 || value > 9.9) return null;
  return Math.round(value * 10) / 10;
}

export async function getVehiclePrivateDetails(vehicleId: string): Promise<VehiclePrivateDetails> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vehicle_private_details")
    .select("license_plate, tire_size_front, tire_size_rear, tire_pressure_front, tire_pressure_rear, engine_oil")
    .eq("vehicle_id", vehicleId)
    .maybeSingle();

  if (error || !data) return EMPTY_PRIVATE_DETAILS;

  return {
    licensePlate: data.license_plate,
    tireSizeFront: data.tire_size_front,
    tireSizeRear: data.tire_size_rear,
    tirePressureFront: data.tire_pressure_front === null ? null : Number(data.tire_pressure_front),
    tirePressureRear: data.tire_pressure_rear === null ? null : Number(data.tire_pressure_rear),
    engineOil: data.engine_oil,
  };
}

export async function saveVehiclePrivateDetails(vehicleId: string, details: VehiclePrivateDetails): Promise<void> {
  const supabase = await createClient();
  const { data: userData, error: userError } = await getCachedUser();
  if (userError || !userData.user) throw new Error("Utilisateur non authentifié");

  if (!hasPrivateDetails(details)) {
    const { error } = await supabase.from("vehicle_private_details").delete().eq("vehicle_id", vehicleId);
    if (error) throw error;
    return;
  }

  const { error } = await supabase.from("vehicle_private_details").upsert(
    {
      vehicle_id: vehicleId,
      license_plate: details.licensePlate,
      tire_size_front: details.tireSizeFront,
      tire_size_rear: details.tireSizeRear,
      tire_pressure_front: details.tirePressureFront,
      tire_pressure_rear: details.tirePressureRear,
      engine_oil: details.engineOil,
    },
    { onConflict: "vehicle_id" },
  );
  if (error) throw error;
}
