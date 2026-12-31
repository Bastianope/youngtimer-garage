-- Infos privées d'un véhicule : plaque, dimensions et pressions des pneus, huile moteur.
-- Table séparée de vehicles (lisible par tous quand le véhicule est public) :
-- seul le propriétaire courant peut lire ou modifier ces infos, quelle que soit la visibilité du véhicule.

create table public.vehicle_private_details (
  vehicle_id uuid primary key references public.vehicles(id) on delete cascade,
  license_plate text,
  tire_size_front text,
  tire_size_rear text,
  tire_pressure_front numeric(3, 1),
  tire_pressure_rear numeric(3, 1),
  engine_oil text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint vehicle_private_details_plate_length check (license_plate is null or char_length(license_plate) <= 20),
  constraint vehicle_private_details_tire_front_length check (tire_size_front is null or char_length(tire_size_front) <= 40),
  constraint vehicle_private_details_tire_rear_length check (tire_size_rear is null or char_length(tire_size_rear) <= 40),
  constraint vehicle_private_details_oil_length check (engine_oil is null or char_length(engine_oil) <= 60),
  constraint vehicle_private_details_pressure_front check (tire_pressure_front is null or tire_pressure_front between 0.5 and 9.9),
  constraint vehicle_private_details_pressure_rear check (tire_pressure_rear is null or tire_pressure_rear between 0.5 and 9.9)
);

create trigger vehicle_private_details_set_updated_at
before update on public.vehicle_private_details
for each row execute function public.set_updated_at();

alter table public.vehicle_private_details enable row level security;

create policy vehicle_private_details_select_owner
on public.vehicle_private_details for select
using (exists (
  select 1 from public.vehicles v
  where v.id = vehicle_id and v.current_owner_user_id = auth.uid()
));

create policy vehicle_private_details_insert_owner
on public.vehicle_private_details for insert
with check (exists (
  select 1 from public.vehicles v
  where v.id = vehicle_id and v.current_owner_user_id = auth.uid()
));

create policy vehicle_private_details_update_owner
on public.vehicle_private_details for update
using (exists (
  select 1 from public.vehicles v
  where v.id = vehicle_id and v.current_owner_user_id = auth.uid()
))
with check (exists (
  select 1 from public.vehicles v
  where v.id = vehicle_id and v.current_owner_user_id = auth.uid()
));

create policy vehicle_private_details_delete_owner
on public.vehicle_private_details for delete
using (exists (
  select 1 from public.vehicles v
  where v.id = vehicle_id and v.current_owner_user_id = auth.uid()
));

-- Aucun accès anonyme
revoke all on public.vehicle_private_details from anon;
grant select, insert, update, delete on public.vehicle_private_details to authenticated;
-- TRUNCATE échappe aux règles RLS : on le retire, comme les droits par défaut inutiles
revoke truncate, references, trigger on public.vehicle_private_details from authenticated;
