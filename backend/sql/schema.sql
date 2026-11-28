
create table if not exists public.usuarios (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text not null unique,
  telefone text,
  senha_hash text not null,
  criado_em timestamptz not null default now()
);

create index if not exists idx_usuarios_email on public.usuarios (email);
