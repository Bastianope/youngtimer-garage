-- Crédit de la photo de couverture d'un modèle (photos sous licence libre, Wikimedia Commons).
alter table public.car_models
  add column if not exists cover_image_credit text,
  add column if not exists cover_image_credit_url text;

comment on column public.car_models.cover_image_credit is 'Crédit affiché sous la photo, ex. « Photo : Auteur, CC BY-SA 4.0, via Wikimedia Commons »';
comment on column public.car_models.cover_image_credit_url is 'Lien vers la page source de la photo (licence)';
