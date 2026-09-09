-- ============================================================
-- VASK HUB — initial schema
-- Run this in the Supabase SQL editor after creating your project.
-- Then copy .env.example to .env and paste your URL + anon key.
-- ============================================================

-- ---------- Services ----------
create table if not exists public.services (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  title         text not null,
  tagline       text default '',
  description   text default '',
  icon          text default 'web',          -- key mapped in src/components/Icons.jsx
  delivery_badge text default 'Fast delivery',
  order_index   int  default 0,
  active        boolean default true,
  created_at    timestamptz default now()
);

create table if not exists public.service_features (
  id          uuid primary key default gen_random_uuid(),
  service_id  uuid references public.services(id) on delete cascade,
  label       text not null,
  order_index int  default 0
);

-- ---------- Team ----------
create table if not exists public.team_members (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  role        text default '',
  bio         text default '',
  initials    text default '',
  accent      boolean default false,         -- true => volt avatar, false => ink
  order_index int  default 0
);

-- ---------- Contact messages ----------
create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name       text,
  email      text,
  phone      text,
  service    text,
  message    text,
  status     text default 'new'              -- new | replied
);

-- ---------- Row Level Security ----------
alter table public.services        enable row level security;
alter table public.service_features enable row level security;
alter table public.team_members    enable row level security;
alter table public.messages        enable row level security;

-- Public read for the marketing content
drop policy if exists "services_public_read" on public.services;
create policy "services_public_read" on public.services
  for select using (true);

drop policy if exists "features_public_read" on public.service_features;
create policy "features_public_read" on public.service_features
  for select using (true);

drop policy if exists "team_public_read" on public.team_members;
create policy "team_public_read" on public.team_members
  for select using (true);

-- Anyone can submit a contact message (insert only, no read)
drop policy if exists "messages_insert_anon" on public.messages;
create policy "messages_insert_anon" on public.messages
  for insert with check (true);

-- ---------- Seed ----------
insert into public.services (slug, title, tagline, description, icon, delivery_badge, order_index) values
  ('web',       'Website Development',       'Responsive, mobile-friendly websites that make your business look professional online.', 'Mobile-first websites with everything a local business needs to turn visits into enquiries.', 'web',       '2–7 days',    1),
  ('marketing', 'Digital Marketing Packs',   'Get visible on Instagram and Google fast, with content and creatives ready to post.',    'Complete setup packs that make your business easy to find online and easy to trust.',          'marketing', 'From 3 days', 2),
  ('schools',   'School & Institution Kits', 'Everything a school or coaching centre needs to admit students and look organised.',     'A complete set of admission and branding materials, tailored to how schools admit students.',   'schools',   'Kit based',   3),
  ('docs',      'Business Documentation',    'Pitch decks, proposals, and DPRs that make your business look ready for anything.',     'Professional documents that make startups, businesses, and students look ready.',              'docs',      'Fast draft',  4)
on conflict (slug) do nothing;

insert into public.service_features (service_id, label, order_index)
select s.id, f.label, f.ord
from public.services s
cross join lateral (
  values
    ('Contact & enquiry button', 1),
    ('Google Maps embed', 2),
    ('Contact & enquiry form', 3),
    ('Basic SEO', 4),
    ('Custom design & layout', 5),
    ('Services & offers pages', 6),
    ('Photo & text integration', 7),
    ('Hosting assistance', 8)
) as f(label, ord)
where s.slug = 'web'
on conflict do nothing;

insert into public.service_features (service_id, label, order_index)
select s.id, f.label, f.ord
from public.services s
cross join lateral (
  values
    ('Instagram profile setup', 1),
    ('Content calendar', 2),
    ('Post graphics (4–8 / month)', 3),
    ('Google Business Profile setup', 4),
    ('Digital visiting card', 5),
    ('Promotional creatives', 6),
    ('Caption writing & posting guidance', 7),
    ('Reply templates', 8)
) as f(label, ord)
where s.slug = 'marketing'
on conflict do nothing;

insert into public.service_features (service_id, label, order_index)
select s.id, f.label, f.ord
from public.services s
cross join lateral (
  values
    ('Admission poster & creatives', 1),
    ('Brochure / prospectus layout', 2),
    ('ID card design', 3),
    ('Timetable design', 4),
    ('Admission landing page', 5),
    ('Admission form link', 6),
    ('Print-ready files', 7),
    ('Enquiry form setup', 8)
) as f(label, ord)
where s.slug = 'schools'
on conflict do nothing;

insert into public.service_features (service_id, label, order_index)
select s.id, f.label, f.ord
from public.services s
cross join lateral (
  values
    ('Pitch decks for startups', 1),
    ('Business proposals', 2),
    ('DPRs (Detailed Project Reports)', 3),
    ('Presentations for teams & students', 4),
    ('Content structuring & writing', 5),
    ('Numbers, charts & tables', 6),
    ('Print-ready & PDF exports', 7),
    ('Editable templates', 8)
) as f(label, ord)
where s.slug = 'docs'
on conflict do nothing;

insert into public.team_members (name, role, bio, initials, accent, order_index) values
  ('Akshaya', 'Chief Executive Officer', 'Leads vision, client relationships, and delivery — making sure every project lands on time and on promise.', 'A', true,  1),
  ('Rishi',   'Chief Financial Officer', 'Keeps pricing transparent, operations sharp, and the numbers honest — so small businesses can trust every quote.',   'R', false, 2)
on conflict do nothing;