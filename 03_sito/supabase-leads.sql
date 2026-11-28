-- Tabella per le richieste di contatto del sito hablasmart.it
-- Da eseguire una volta nel SQL Editor di Supabase.

create table if not exists public.leads (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name       text not null,
  email      text not null,
  phone      text,
  service    text,
  message    text not null,
  handled    boolean not null default false
);

-- Sicurezza: nessun accesso pubblico. Scrive solo la funzione server
-- con la service role key.
alter table public.leads enable row level security;
