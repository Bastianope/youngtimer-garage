-- Étape 2 : le site lit et écrit le VIN et le numéro de châssis dans vehicle_private_details (0028).
-- On retire les anciennes colonnes de vehicles, lisibles par tous sur un véhicule public.

alter table public.vehicles
  drop column vin,
  drop column chassis_number;
