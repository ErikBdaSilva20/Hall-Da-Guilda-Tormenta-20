-- Guild Hall: profiles, user_roles, wallets (1:1 com auth.users)
-- Ver Architecture Spine AD-1, AD-3, AD-4: papel/status/saldo vivem em tabelas
-- separadas de dados livres (nome/avatar), sem GRANT de escrita para authenticated.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text not null default '',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'jogador' check (role in ('owner', 'admin', 'jogador')),
  status text not null default 'ativo' check (status in ('ativo', 'suspenso', 'banido'))
);

create table public.wallets (
  user_id uuid primary key references auth.users (id) on delete cascade,
  saldo_dg integer not null default 0 check (saldo_dg >= 0 and saldo_dg <= 100),
  congelado boolean not null default false
);

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.wallets enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid () = id);

create policy "user_roles_select_own" on public.user_roles for select using (auth.uid () = user_id);

create policy "wallets_select_own" on public.wallets for select using (auth.uid () = user_id);

-- GRANT é uma camada separada da RLS: desde mai/2026 o Supabase nao expoe mais
-- tabelas novas a Data API por padrao sem GRANT explicito (RLS so filtra linhas
-- de uma tabela ja acessivel). Nunca GRANT de insert/update/delete aqui (AD-1).
grant select on table public.profiles to authenticated;

grant select on table public.user_roles to authenticated;

grant select on table public.wallets to authenticated;

-- Provisiona profiles/user_roles/wallets automaticamente a cada novo usuario
-- (padrao oficial Supabase: function SECURITY DEFINER + trigger AFTER INSERT).
create function public.handle_new_user () returns trigger language plpgsql security definer
set
  search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id);
  insert into public.user_roles (user_id) values (new.id);
  insert into public.wallets (user_id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users for each row
execute procedure public.handle_new_user ();
