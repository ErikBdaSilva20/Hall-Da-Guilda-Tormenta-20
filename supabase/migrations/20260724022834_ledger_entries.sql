-- Guild Hall: Story 2.1 — extrato do usuario (ledger_entries).
-- Ver Architecture Spine AD-1, AD-5: tabela sensivel, append-only, sem GRANT
-- de insert/update/delete pra authenticated (so as futuras Edge Functions,
-- via service role, escrevem aqui — a primeira e banco-ajustar, Story 2.2).

create table public.ledger_entries (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references auth.users (id) on delete cascade,
  valor integer not null,
  motivo text not null,
  created_at timestamptz not null default now()
);

alter table public.ledger_entries enable row level security;

create policy "ledger_entries_select_own_or_admin" on public.ledger_entries for select using (
  auth.uid () = user_id
  or exists (
    select 1
    from user_roles
    where
      user_id = auth.uid ()
      and role in ('owner', 'admin')
  )
);

grant select on table public.ledger_entries to authenticated;
