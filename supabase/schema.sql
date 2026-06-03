-- Выполните в SQL Editor проекта Supabase (Database → SQL).
-- Несколько проектов на пользователя: первичный ключ — id строки, не user_id.
--
-- Если ранее была таблица с PRIMARY KEY (user_id), удалите её и создайте заново:
--   drop table if exists public.user_editor_projects cascade;

create table if not exists public.user_editor_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null default 'Проект',
  payload jsonb not null,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create index if not exists user_editor_projects_user_id_updated_idx
  on public.user_editor_projects (user_id, updated_at desc);

alter table public.user_editor_projects enable row level security;

create policy "user_editor_projects_select_own"
  on public.user_editor_projects for select
  using (auth.uid() = user_id);

create policy "user_editor_projects_insert_own"
  on public.user_editor_projects for insert
  with check (auth.uid() = user_id);

create policy "user_editor_projects_update_own"
  on public.user_editor_projects for update
  using (auth.uid() = user_id);

create policy "user_editor_projects_delete_own"
  on public.user_editor_projects for delete
  using (auth.uid() = user_id);
