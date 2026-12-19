-- Table des demandes de contact (F02). À exécuter dans Supabase → SQL Editor.
create table if not exists public.contact_requests (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  reason        text not null check (reason in ('recrutement','client','ia','partenariat')),
  locale        text not null default 'fr',
  name          text not null,
  email         text not null,
  phone         text,
  organization  text,
  role          text,
  contract      text,
  service       text,
  deadline      text,
  "companySize" text,
  goal          text,
  "collabType"  text,
  message       text not null,
  consent       boolean not null,
  consent_at    timestamptz not null,
  status        text not null default 'nouveau'
);

-- Aucune lecture/écriture publique : seule la clé service (côté serveur) y accède.
alter table public.contact_requests enable row level security;

-- Conservation 24 mois (section 10) : à planifier avec pg_cron (Database → Extensions → pg_cron).
-- select cron.schedule('purge-contacts', '0 3 * * *', $$delete from public.contact_requests where created_at < now() - interval '24 months'$$);
