-- CODEC (SUAS Indore) — Supabase Postgres Schema & Row Level Security (RLS)
-- Run this entire script inside your Supabase Dashboard -> SQL Editor.

-- 1. Events table
create table if not exists public.events (
  id text primary key,
  title text not null,
  subtitle text not null default '',
  category text not null check (category in ('Hackathons', 'Flagship', 'Workshops')),
  status text not null check (status in ('Organized', 'Upcoming')),
  registration_open boolean not null default false,
  is_flagship boolean not null default false,
  date text not null,
  time text not null default '',
  venue text not null default '',
  tag_variant text not null default 'lavender' check (tag_variant in ('lavender', 'apricot', 'ink')),
  tag_label text not null default 'UPCOMING EVENT',
  speakers jsonb not null default '[]'::jsonb,
  tracks jsonb not null default '[]'::jsonb,
  description text not null default '',
  agenda jsonb not null default '[]'::jsonb,
  prerequisites text not null default '',
  created_at timestamptz not null default now()
);

-- 2. Student event registrations table
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  event_id text not null references public.events(id) on delete cascade,
  event_title text not null,
  name text not null,
  email text not null,
  enrollment text not null,
  year text not null,
  track text not null default 'General',
  created_at timestamptz not null default now()
);

create index if not exists registrations_event_id_idx on public.registrations(event_id);

-- 3. Enable Row Level Security
alter table public.events enable row level security;
alter table public.registrations enable row level security;

-- Public can view all events
drop policy if exists "Public read events" on public.events;
create policy "Public read events"
  on public.events
  for select
  to anon, authenticated
  using (true);

-- Authenticated admins (created in Supabase Auth -> Users) can manage events
drop policy if exists "Authenticated manage events" on public.events;
create policy "Authenticated manage events"
  on public.events
  for all
  to authenticated
  using (true)
  with check (true);

-- Any student visitor can submit an event registration
drop policy if exists "Public submit registration" on public.registrations;
create policy "Public submit registration"
  on public.registrations
  for insert
  to anon, authenticated
  with check (true);

-- Only authenticated admins can view or delete student registrations
drop policy if exists "Authenticated read registrations" on public.registrations;
create policy "Authenticated read registrations"
  on public.registrations
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated delete registrations" on public.registrations;
create policy "Authenticated delete registrations"
  on public.registrations
  for delete
  to authenticated
  using (true);

-- 4. Seed initial CODEC events (safe to re-run)
insert into public.events (
  id, title, subtitle, category, status, registration_open, is_flagship,
  date, time, venue, tag_variant, tag_label, speakers, tracks, description, agenda, prerequisites
)
values
  (
    'symbiosis-skill-hackathon',
    'SYMBIOSIS Skill Hackathon',
    'Upcoming flagship campus hackathon under CODEC—uniting student builders to prototype practical engineering solutions.',
    'Hackathons',
    'Upcoming',
    true,
    true,
    'February 2027',
    'Flagship Hackathon Edition',
    'Symbiosis University of Applied Sciences, Indore',
    'apricot',
    'UPCOMING • FEB 2027',
    '["CODEC Core Committee", "Technical Mentors & Jury"]'::jsonb,
    '["Applied AI & Automation", "Full-Stack Web Systems", "Smart Campus Tech", "Open Innovation"]'::jsonb,
    'Scheduled for February 2027 under CODEC, the SYMBIOSIS Skill Hackathon brings multidisciplinary student teams together at SUAS Indore for rapid prototyping, mentor critiques, and live jury demos.',
    '[{"time":"Day 01 Morning","item":"Opening Keynote, Problem Statements & Track Briefing"},{"time":"Day 01 Evening","item":"Architecture Review & Mentor Office Hours"},{"time":"Day 02 Finale","item":"Live Prototype Demos & Jury Evaluation"}]'::jsonb,
    'Open to student teams across departments. Register directly below.'
  ),
  (
    'sih-internal-round',
    'SIH Internal Round',
    'Campus-level Smart India Hackathon screening and pitching round organized by CODEC.',
    'Hackathons',
    'Organized',
    false,
    false,
    'Organized',
    'Campus Qualifier',
    'SUAS Indore Auditorium & Labs',
    'ink',
    'ORGANIZED EVENT',
    '["Faculty Jury Panel", "CODEC Technical Committee"]'::jsonb,
    '["Software Edition", "Hardware & IoT", "Civic & Social Innovation"]'::jsonb,
    'CODEC organized the Smart India Hackathon (SIH) Internal Round at Symbiosis University of Applied Sciences, Indore—guiding student teams through problem statement selection, technical feasibility pitches, and jury evaluation.',
    '[{"time":"Stage 01","item":"Team Shortlisting & Problem Statement Pitch Decks"},{"time":"Stage 02","item":"Technical Jury Q&A & Prototype Validation"},{"time":"Stage 03","item":"Campus Finalist Nominations"}]'::jsonb,
    'Organized for SUAS Indore teams competing in Smart India Hackathon.'
  ),
  (
    'exit-denied',
    'EXIT DENIED',
    'Multi-round campus technical & logic challenge organized by CODEC.',
    'Flagship',
    'Organized',
    false,
    false,
    'Organized',
    'Multi-Round Challenge',
    'SUAS Indore Auditorium & Computer Labs',
    'ink',
    'ORGANIZED EVENT',
    '["CODEC Core Committee", "Technical & Web Dev Teams"]'::jsonb,
    '["Logic & Cipher Stages", "Live Debugging", "System Escape Rounds"]'::jsonb,
    'EXIT DENIED challenged student squads across layered technical puzzles, interactive web stages, and timed elimination rounds—co-designed by CODEC’s Web Development, Media, Management, and Marketing teams.',
    '[{"time":"Round 01","item":"Signal Breach — Rapid Logic & Code Tracing"},{"time":"Round 02","item":"Lockdown Layer — Interactive Web & Debugging Puzzles"},{"time":"Final Stage","item":"Exit Protocol — Live Finale"}]'::jsonb,
    'Organized for student squads across campus.'
  ),
  (
    'creative-web-studio',
    'Web & Interface Engineering Clinic',
    'Upcoming hands-on frontend and web architecture session by the Web Development wing.',
    'Workshops',
    'Upcoming',
    true,
    false,
    'Upcoming',
    'Schedule TBA',
    'SUAS Indore Computer Lab',
    'lavender',
    'UPCOMING WORKSHOP',
    '["Tanishka Gupta", "Naman Khatri", "Jisha Salariya"]'::jsonb,
    '["React & TypeScript", "Responsive Layouts", "Production Deployment"]'::jsonb,
    'An upcoming studio workshop guided by CODEC’s Web Development team covering component design, responsive grids, and shipping real web applications.',
    '[{"time":"Part 01","item":"Modern Frontend Architecture & Design Systems"},{"time":"Part 02","item":"Interactive UI & Live Deployment"}]'::jsonb,
    'Basic HTML/CSS familiarity. Bring your laptop.'
  ),
  (
    'media-brand-sprint',
    'Visual Storytelling & Media Production Lab',
    'Upcoming creative session on event branding, motion reels, and campus outreach.',
    'Workshops',
    'Upcoming',
    true,
    false,
    'Upcoming',
    'Schedule TBA',
    'SUAS Indore Media Studio',
    'lavender',
    'UPCOMING WORKSHOP',
    '["Tanisha Patidar", "Vinay Pratap Singh"]'::jsonb,
    '["Brand Systems", "Motion Teasers", "Campus Campaigns"]'::jsonb,
    'Explore how CODEC’s Media and Marketing teams craft cohesive visual identities, digital posters, and launch storytelling for major campus events.',
    '[{"time":"Part 01","item":"Visual Identity & Editorial Layout Craft"},{"time":"Part 02","item":"Motion Teasers & Launch Strategy"}]'::jsonb,
    'Open to all students interested in creative media and digital storytelling.'
  )
on conflict (id) do nothing;
