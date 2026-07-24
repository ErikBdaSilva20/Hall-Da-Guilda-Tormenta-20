-- Guild Hall: Story 1.4 — permite ao dono atualizar seu proprio profile (nome/avatar)
-- e cria o bucket "avatars" do Supabase Storage.
-- `profiles` nao e uma tabela sensivel (AD-1 lista wallets/user_roles/etc.; nome e
-- avatar sao dado livremente editavel pelo dono) — seguro liberar update direto
-- do client, sem Edge Function.

create policy "profiles_update_own" on public.profiles
for update using (auth.uid () = id)
with
  check (auth.uid () = id);

grant
update (nome, avatar_url) on table public.profiles to authenticated;

-- Bucket publico: avatar nao e dado sensivel: leitura publica evita o custo de
-- signed URLs expirando; escrita continua restrita ao dono via policies abaixo
-- (Consistency Conventions da Architecture Spine: escrita restrita ao dono).
insert into
  storage.buckets (id, name, public)
values
  ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "avatars_insert_own" on storage.objects for insert
with
  check (
    bucket_id = 'avatars'
    and (storage.foldername (name)) [1] = auth.uid ()::text
  );

create policy "avatars_update_own" on storage.objects
for update using (
  bucket_id = 'avatars'
  and (storage.foldername (name)) [1] = auth.uid ()::text
)
with
  check (
    bucket_id = 'avatars'
    and (storage.foldername (name)) [1] = auth.uid ()::text
  );
