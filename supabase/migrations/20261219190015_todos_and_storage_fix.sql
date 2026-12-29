grant select on table public.todos to anon, authenticated;

insert into storage.buckets (id, name, public)
values ('lowkee-assets', 'lowkee-assets', true)
on conflict (id) do update set public = excluded.public;