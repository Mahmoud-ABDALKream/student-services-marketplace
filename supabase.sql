-- Run this whole file in Supabase > SQL Editor

-- 1) tables
create table services (
  id serial primary key,
  name text not null,
  category text not null,
  price text not null,
  provider text not null,
  phone text,
  email text,
  description text,
  approved boolean default false
);

create table requests (
  id serial primary key,
  name text not null,
  email text not null,
  phone text not null,
  service_id int references services(id),
  details text not null,
  created_at timestamptz default now()
);

create table messages (
  id serial primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);

-- 2) security (RLS)
alter table services enable row level security;
alter table requests enable row level security;
alter table messages enable row level security;

grant select, insert on services to anon, authenticated;
grant insert on requests, messages to anon, authenticated;
grant usage on all sequences in schema public to anon, authenticated;

-- everyone can read approved services
create policy "read approved services" on services
  for select using (approved = true);

-- new offered services wait for approval
create policy "offer a service" on services
  for insert with check (approved = false);

create policy "send request" on requests
  for insert with check (true);

create policy "send message" on messages
  for insert with check (true);

-- 3) sample data
insert into services (name, category, price, provider, phone, email, description, approved) values
('Math Tutoring', 'Tutoring', '100 EGP / hour', 'Ahmed Samir', '01012345678', 'ahmed.samir@student.edu', 'Private lessons for Math 1 and Math 2. I explain the lectures step by step and solve old exam questions with you.', true),
('English Conversation Practice', 'Tutoring', '80 EGP / hour', 'Mona Hassan', '01123456789', 'mona.hassan@student.edu', 'Practice speaking English in a relaxed way. Good for students who want to improve before interviews or presentations.', true),
('Logo Design', 'Graphic Design', '300 EGP', 'Omar Khaled', '01234567890', 'omar.khaled@student.edu', 'I design a simple logo for your project or student club. You get 2 versions and the files in PNG and PDF.', true),
('Social Media Post Design', 'Graphic Design', '50 EGP / post', 'Sara Adel', '01098765432', 'sara.adel@student.edu', 'Posters and posts for Facebook and Instagram. Send me the text and the colors you like and I will do the rest.', true),
('Document Printing', 'Printing', '1 EGP / page', 'Youssef Ali', '01155544433', 'youssef.ali@student.edu', 'Black and white or color printing for reports and lecture notes. You can pick up the papers from the campus gate.', true),
('Project Poster Printing', 'Printing', '60 EGP', 'Youssef Ali', '01155544433', 'youssef.ali@student.edu', 'A2 poster printing for graduation and course projects. Ready in one day.', true),
('HTML and CSS Help', 'Programming', '120 EGP / hour', 'Nada Mahmoud', '01277788899', 'nada.mahmoud@student.edu', 'I help you understand HTML, CSS and basic JavaScript, and fix errors in your web pages.', true),
('CV Writing', 'Writing', '100 EGP', 'Mona Hassan', '01123456789', 'mona.hassan@student.edu', 'I write and format a clean one-page CV in English. Delivered in Word and PDF within two days.', true);
