-- Le VIN et le numéro de châssis passent dans les infos privées (propriétaire seul).
-- Dans vehicles, ils étaient lisibles par tous quand le véhicule était public.
-- Étape 1 : nouvelles colonnes et copie des valeurs existantes. La suppression des colonnes
-- de vehicles se fait dans 0029, une fois le site passé sur les nouvelles colonnes.

alter table public.vehicle_private_details
  add column vin text,
  add column chassis_number text,
  add constraint vehicle_private_details_vin_length check (vin is null or char_length(vin) <= 40),
  add constraint vehicle_private_details_chassis_length check (chassis_number is null or char_length(chassis_number) <= 40);

insert into public.vehicle_private_details (vehicle_id, vin, chassis_number)
select id, vin, chassis_number
from public.vehicles
where vin is not null or chassis_number is not null
on conflict (vehicle_id) do update
set vin = excluded.vin,
    chassis_number = excluded.chassis_number;
