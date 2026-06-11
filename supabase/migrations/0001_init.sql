-- Sistema de Anamnese Digital - schema inicial
-- Execute este script no SQL editor do Supabase (Database > SQL Editor)

create extension if not exists "pgcrypto";

-- Perfis profissionais (1:1 com auth.users)
create table if not exists public.professional_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  professional_registration text,
  specialty text,
  institution text,
  signature_text text,
  consent_accepted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.professional_profiles enable row level security;

create policy "Usuários gerenciam o próprio perfil"
  on public.professional_profiles
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Anamneses
create table if not exists public.anamneses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  patient_name text,
  status text not null default 'draft' check (status in ('draft', 'finalized')),
  data jsonb not null default '{}'::jsonb,
  report_text text,
  report_generated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.anamneses enable row level security;

create policy "Usuários gerenciam as próprias anamneses"
  on public.anamneses
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create index if not exists anamneses_user_id_idx on public.anamneses (user_id);
create index if not exists anamneses_patient_name_idx on public.anamneses using gin (to_tsvector('portuguese', coalesce(patient_name, '')));

-- updated_at automático
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_updated_at on public.professional_profiles;
create trigger set_updated_at
  before update on public.professional_profiles
  for each row execute function public.set_updated_at();

drop trigger if exists set_updated_at on public.anamneses;
create trigger set_updated_at
  before update on public.anamneses
  for each row execute function public.set_updated_at();

-- Cria automaticamente um perfil profissional vazio ao registrar o usuário
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.professional_profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
