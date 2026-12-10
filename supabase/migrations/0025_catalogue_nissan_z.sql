-- Catalogue : Nissan 370Z et 300ZX (Z32), pour les dossiers de la lignée Z.
-- Statut « à vérifier », comme le reste du catalogue. Relançable sans risque.
-- À lancer dans le SQL Editor Supabase AVANT de merger la PR.

insert into public.car_models (make_id, name, slug, description, source_type, source_name, verification_status, published_at)
select mk.id, v.name, v.slug, v.description, 'demo', 'Dossiers Youngtimer Garage', 'unverified', now()
from (values
  ('300ZX (Z32)', '300zx-z32',
   'GT japonaise produite de 1989 à 2000, vendue en France de 1990 à 1996 uniquement en version Twin Turbo : V6 VG30DETT de 3 litres, deux turbos Garrett, 280 ch, quatre roues directrices Super HICAS. Carrosseries deux places à toit en T, 2+2, slicktop et cabriolet (hors Europe).'),
  ('370Z', '370z',
   'Coupé et roadster propulsion vendus en France de 2009 à 2020 : V6 atmosphérique VQ37VHR de 3,7 litres, 328 à 331 ch (344 ch en Nismo), boîte manuelle 6 vitesses avec SynchroRev Match ou automatique 7 vitesses. Dernière Z commercialisée en Europe.')
) as v(name, slug, description)
join public.car_makes mk on mk.slug = 'nissan'
on conflict do nothing;

insert into public.car_generations (model_id, name, year_start, year_end, body_type)
select m.id, g.name, g.year_start, g.year_end, 'coupé'
from (values
  ('300zx-z32', '300ZX (Z32)', 1989, 2000),
  ('370z', '370Z (Z34)', 2009, 2020)
) as g(model_slug, name, year_start, year_end)
join public.car_makes mk on mk.slug = 'nissan'
join public.car_models m on m.make_id = mk.id and m.slug = g.model_slug
where not exists (select 1 from public.car_generations x where x.model_id = m.id);

notify pgrst, 'reload schema';

-- Contrôle : 2 lignes attendues, chacune avec generations = 1
select m.slug as modele, count(g.id) as generations
from public.car_models m
join public.car_makes mk on mk.id = m.make_id
left join public.car_generations g on g.model_id = m.id
where mk.slug = 'nissan' and m.slug in ('300zx-z32', '370z')
group by 1 order by 1;
