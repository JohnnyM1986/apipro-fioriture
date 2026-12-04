-- ApiPRO – Migrazione 0006 (release 0.5.0, 04/12/2026)
-- Colza e girasole: data di semina (colza) e data di semina o di emergenza (girasole), facoltative.
-- Con la data l'app stima la fioritura a gradi giorno con le soglie UNIPD (M. Birolo, mail 03/12/2026:
-- «campo facoltativo per la data di semina della colza e di semina/emergenza del girasole, distinguendo
-- però le due informazioni»). Le due date restano in colonne separate.

alter table public.observations add column if not exists sowing_date date;
alter table public.observations add column if not exists emergence_date date;

alter table public.observations drop constraint if exists observations_sowing_check;
alter table public.observations add constraint observations_sowing_check check (
  -- solo per le specie che dipendono dalla semina
  (sowing_date is null or species_id in ('colza', 'girasole'))
  and (emergence_date is null or species_id = 'girasole')
  -- non dopo l'osservazione e al massimo 15 mesi prima
  and (sowing_date is null or (sowing_date <= observed_on and sowing_date >= observed_on - 460))
  and (emergence_date is null or (emergence_date <= observed_on and emergence_date >= observed_on - 460))
  and (sowing_date is null or emergence_date is null or sowing_date <= emergence_date)
);

-- esportazione: due colonne in fondo (create or replace accetta solo colonne aggiunte alla fine)
create or replace view public.export_observations
with (security_invoker = true) as
select
  o.id                       as id_osservazione,
  o.participant_id           as id_partecipante,
  o.site_id                  as id_luogo,
  o.species_id               as specie_id,
  s.scientific               as specie_nome_scientifico,
  o.phase_code               as fase_fenologica,
  o.observed_on              as data_osservazione,
  o.created_at               as data_inserimento,
  round(o.lat::numeric, 6)   as latitudine,
  round(o.lon::numeric, 6)   as longitudine,
  (o.photo_path is not null) as foto_presente,
  o.note                     as note,
  array_to_string(o.qc_flags, ';') as avvisi_qualita,
  o.updated_at               as data_ultima_modifica,
  o.sowing_date              as data_semina,
  o.emergence_date           as data_emergenza
from public.observations o
join public.species s on s.id = o.species_id
where not o.deleted;
