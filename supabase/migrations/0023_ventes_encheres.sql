-- Ventes aux enchères de voitures de collection dans l'agenda (badge « Vente aux enchères »).
-- Relançable sans risque. Déjà appliquée en production via le SQL Editor / MCP.

alter table public.events drop constraint if exists events_event_kind_check;
alter table public.events add constraint events_event_kind_check
  check (event_kind = any (array['rassemblement'::text, 'rallye'::text, 'vente_encheres'::text]));

-- Rendez-vous du dernier dimanche du mois (Oignies, Touques, Vallet) rattachés à leur série
update public.events set series_slug = 'rencontres-9-9-bis-oignies'
where title = 'Les Rencontres du 9/9 bis' and series_slug is null;
update public.events set series_slug = 'toques-du-volant-touques'
where title = 'Les Toqués du volant' and series_slug is null;
update public.events set series_slug = 'derouilles-3-provinces-vallet'
where title = 'Le rendez-vous des Dérouillés des 3 provinces' and series_slug is null;

notify pgrst, 'reload schema';
