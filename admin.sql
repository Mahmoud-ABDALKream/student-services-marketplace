-- Admin setup. Run this whole file in Supabase > SQL Editor (after supabase.sql)

-- 1) admins table: only the users in this table are admins
create table admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table admins enable row level security;
grant select on admins to authenticated;

create policy "read own admin row" on admins
  for select to authenticated using (user_id = auth.uid());

-- 2) admin can see and manage everything
grant update, delete on services to authenticated;
grant select, delete on requests to authenticated;
grant select, delete on messages to authenticated;

create policy "admin read services" on services
  for select to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()));

create policy "admin update services" on services
  for update to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()))
  with check (exists (select 1 from admins where user_id = auth.uid()));

create policy "admin delete services" on services
  for delete to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()));

create policy "admin read requests" on requests
  for select to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()));

create policy "admin delete requests" on requests
  for delete to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()));

create policy "admin read messages" on messages
  for select to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()));

create policy "admin delete messages" on messages
  for delete to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()));

-- deleting a service should not be blocked by old requests
alter table requests drop constraint if exists requests_service_id_fkey;
alter table requests add constraint requests_service_id_fkey
  foreign key (service_id) references services(id) on delete set null;

-- 3) users list (copy of the sign up data, so the admin can see it)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text,
  phone text,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
grant select on profiles to authenticated;

create policy "admin read profiles" on profiles
  for select to authenticated
  using (exists (select 1 from admins where user_id = auth.uid()));

-- fill the profiles table automatically when someone signs up
create schema if not exists private;

create function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, name, email, phone)
  values (new.id, new.raw_user_meta_data->>'name', new.email, new.raw_user_meta_data->>'phone');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- users who signed up before this file
insert into profiles (id, name, email, phone)
select id, raw_user_meta_data->>'name', email, raw_user_meta_data->>'phone'
from auth.users
on conflict do nothing;

-- 4) make yourself admin: sign up on the website first, then put your email and run this line
-- insert into admins (user_id) select id from auth.users where email = 'YOUR-EMAIL@example.com';
