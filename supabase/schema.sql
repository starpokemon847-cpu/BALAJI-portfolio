-- ============================================================================
-- Balaji Portfolio - Supabase PostgreSQL Schema & Seed Data
-- Run this script in your Supabase Dashboard -> SQL Editor
-- ============================================================================

create extension if not exists "pgcrypto";

-- Public portfolio file buckets
insert into storage.buckets (id, name, public)
values
  ('certificates', 'certificates', true),
  ('resumes', 'resumes', true)
on conflict (id) do update set public = excluded.public;

-- 1. Profile (Home, About, Resume header, Contact links)
create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  headline text not null,
  tagline text not null,
  about_bio text not null,
  about_extended text,
  location text,
  email text,
  phone text,
  availability text default 'Open to opportunities',
  avatar_url text,
  resume_url text,
  github_url text,
  linkedin_url text,
  twitter_url text,
  website_url text,
  years_experience integer default 0,
  projects_completed integer default 0,
  certifications_count integer default 0,
  updated_at timestamptz default now()
);

-- 2. Skills
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  proficiency integer not null check (proficiency >= 0 and proficiency <= 100),
  icon text,
  sort_order integer default 0
);

-- 3. Certifications
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  issue_date text not null,
  expiry_date text,
  credential_id text,
  credential_url text,
  badge_color text default '#22d3ee',
  skills_covered text[] default '{}',
  sort_order integer default 0
);

-- 4. Achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text not null,
  achieved_date text not null,
  category text not null,
  description text not null,
  impact_metric text,
  link_url text,
  sort_order integer default 0
);

-- 5. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null,
  summary text not null,
  description text not null,
  tech_stack text[] not null default '{}',
  live_url text,
  repo_url text,
  image_url text,
  featured boolean default false,
  highlights text[] default '{}',
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 6. Resume Entries (Experience & Education)
create table if not exists public.resume_entries (
  id uuid primary key default gen_random_uuid(),
  entry_type text not null check (entry_type in ('experience', 'education')),
  title text not null,
  organization text not null,
  location text,
  period text not null,
  description text not null,
  highlights text[] default '{}',
  sort_order integer default 0
);

-- 7. Contact Messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  subject text not null,
  message text not null,
  status text default 'unread',
  created_at timestamptz default now()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.profile enable row level security;
alter table public.skills enable row level security;
alter table public.certifications enable row level security;
alter table public.achievements enable row level security;
alter table public.projects enable row level security;
alter table public.resume_entries enable row level security;
alter table public.contact_messages enable row level security;

-- Public read access for portfolio tables
drop policy if exists "Public read profile" on public.profile;
create policy "Public read profile" on public.profile for select to anon, authenticated using (true);

drop policy if exists "Public read skills" on public.skills;
create policy "Public read skills" on public.skills for select to anon, authenticated using (true);

drop policy if exists "Public read certifications" on public.certifications;
create policy "Public read certifications" on public.certifications for select to anon, authenticated using (true);

drop policy if exists "Public read achievements" on public.achievements;
create policy "Public read achievements" on public.achievements for select to anon, authenticated using (true);

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects" on public.projects for select to anon, authenticated using (true);

drop policy if exists "Public read resume_entries" on public.resume_entries;
create policy "Public read resume_entries" on public.resume_entries for select to anon, authenticated using (true);

-- Public insert access for contact form submissions
drop policy if exists "Public insert contact_messages" on public.contact_messages;
create policy "Public insert contact_messages" on public.contact_messages for insert to anon, authenticated with check (true);

-- Authenticated admin full access
drop policy if exists "Authenticated manage profile" on public.profile;
create policy "Authenticated manage profile" on public.profile for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated manage skills" on public.skills;
create policy "Authenticated manage skills" on public.skills for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated manage certifications" on public.certifications;
create policy "Authenticated manage certifications" on public.certifications for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated manage achievements" on public.achievements;
create policy "Authenticated manage achievements" on public.achievements for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated manage projects" on public.projects;
create policy "Authenticated manage projects" on public.projects for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated manage resume_entries" on public.resume_entries;
create policy "Authenticated manage resume_entries" on public.resume_entries for all to authenticated using (true) with check (true);

drop policy if exists "Authenticated manage contact_messages" on public.contact_messages;
create policy "Authenticated manage contact_messages" on public.contact_messages for all to authenticated using (true) with check (true);

-- Portfolio file storage
drop policy if exists "Public read portfolio certificates" on storage.objects;
create policy "Public read portfolio certificates" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'certificates');

drop policy if exists "Public read portfolio resumes" on storage.objects;
create policy "Public read portfolio resumes" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'resumes');

drop policy if exists "Authenticated manage portfolio certificates" on storage.objects;
create policy "Authenticated manage portfolio certificates" on storage.objects
  for all to authenticated
  using (bucket_id = 'certificates')
  with check (bucket_id = 'certificates');

drop policy if exists "Authenticated manage portfolio resumes" on storage.objects;
create policy "Authenticated manage portfolio resumes" on storage.objects
  for all to authenticated
  using (bucket_id = 'resumes')
  with check (bucket_id = 'resumes');

-- ============================================================================
-- Seed Data (only inserted when tables are empty)
-- ============================================================================
insert into public.profile (
  full_name, headline, tagline, about_bio, about_extended, location, email, phone,
  availability, github_url, linkedin_url, twitter_url, website_url,
  years_experience, projects_completed, certifications_count
)
select
  'Balaji L.',
  'Cybersecurity Undergraduate & Full-Stack Developer',
  'Combining secure software development with practical cybersecurity knowledge—from vulnerability assessment and CTFs to full-stack web & mobile apps.',
  'I''m Balaji L., a Cybersecurity undergraduate pursuing a Bachelor of Engineering in Computer Science and Engineering (Cyber Security) at New Prince Shri Bhavani College of Engineering and Technology, Chennai. I''m passionate about cybersecurity, ethical hacking, full-stack development, and exploring emerging technologies.',
  'My technical interests include network security, web application security, vulnerability assessment, programming, and database management, with hands-on experience using Burp Suite, Nmap, Ghidra, Apktool, and Hydra. I actively participate in Capture The Flag (CTF) competitions, hackathons, and technical events to sharpen my problem-solving abilities, while building web and mobile applications.',
  'Chennai, India',
  'balaji@example.com',
  '+91 98765 43210',
  'Open to Full-Time & Freelance Roles',
  'https://github.com/starpokemon847-cpu',
  'https://www.linkedin.com/in/balaji-l-4bb2773a5/',
  'https://x.com/balaji',
  'https://balaji.dev',
  3,
  18,
  6
where not exists (select 1 from public.profile);

insert into public.skills (name, category, proficiency, sort_order)
select * from (values
  ('TypeScript / JavaScript', 'Frontend', 94, 1),
  ('React & Next.js', 'Frontend', 92, 2),
  ('Tailwind CSS & Design Systems', 'Frontend', 88, 3),
  ('Node.js & Express', 'Backend', 89, 4),
  ('Python & FastAPI', 'Backend', 86, 5),
  ('Java & Spring Boot', 'Backend', 80, 6),
  ('PostgreSQL & Supabase', 'Database & Cloud', 91, 7),
  ('Docker & Linux Administration', 'DevOps & Security', 84, 8),
  ('AWS / Cloud Architecture', 'Database & Cloud', 82, 9),
  ('Application Security & Pentesting', 'DevOps & Security', 78, 10)
) as s(name, category, proficiency, sort_order)
where not exists (select 1 from public.skills);

insert into public.certifications (title, issuer, issue_date, credential_id, credential_url, badge_color, skills_covered, sort_order)
select * from (values
  ('AWS Certified Solutions Architect - Associate', 'Amazon Web Services', '2025-11', 'AWS-SAA-89421', 'https://aws.amazon.com/certification/', '#f59e0b', array['AWS', 'VPC', 'IAM', 'Serverless'], 1),
  ('PostgreSQL & Supabase Database Engineering', 'Supabase / PostgreSQL', '2026-02', 'SUPA-PG-4410', 'https://supabase.com/docs', '#10b981', array['PostgreSQL', 'RLS', 'Edge Functions'], 2),
  ('Google Cloud Professional Cloud Developer', 'Google Cloud', '2025-07', 'GCP-PCD-3109', 'https://cloud.google.com/certification', '#38bdf8', array['GCP', 'Kubernetes', 'Cloud Run'], 3),
  ('CompTIA Security+ (SY0-701)', 'CompTIA', '2025-03', 'COMP-SEC-7721', 'https://www.comptia.org/certifications/security', '#a855f7', array['Network Security', 'Zero Trust', 'Risk Audit'], 4)
) as c(title, issuer, issue_date, credential_id, credential_url, badge_color, skills_covered, sort_order)
where not exists (select 1 from public.certifications);

insert into public.achievements (title, organization, achieved_date, category, description, impact_metric, sort_order)
select * from (values
  ('1st Place - National Cloud & AI Hackathon', 'TechVerse India', '2026-01', 'Hackathon', 'Architected an incident-response dashboard powered by Supabase Realtime and automated anomaly triage within 36 hours.', 'Top 1 of 240 teams', 1),
  ('Open Source Contributor Spotlight', 'Developer Tooling Collective', '2025-09', 'Recognition', 'Authored high-throughput TypeScript schema validators and Postgres RLS testing utilities adopted across community templates.', '1.4k+ GitHub stars', 2),
  ('Best Capstone Architecture Award', 'Department of Computer Science', '2025-05', 'Award', 'Designed a multi-tenant academic workflow portal with role-based access control and sub-60ms p95 API latency.', '99.95% uptime SLA', 3),
  ('Top 5% Finalist - Cyber Defense CTF', 'InfoSec Collegiate League', '2024-11', 'Competition', 'Solved web exploitation, privilege escalation, and network forensics challenges in a 24-hour red/blue team event.', 'Rank 14 / 320', 4)
) as a(title, organization, achieved_date, category, description, impact_metric, sort_order)
where not exists (select 1 from public.achievements);

insert into public.projects (title, slug, category, summary, description, tech_stack, live_url, repo_url, featured, highlights, sort_order)
select * from (values
  (
    'PulseOps Realtime Telemetry',
    'pulseops-realtime-telemetry',
    'Full-Stack',
    'Distributed uptime monitor and alerting workspace built with React, TypeScript, and Supabase Realtime.',
    'PulseOps streams service health checks into PostgreSQL with row-level tenant isolation and broadcasts live incident timelines over Supabase channels. Includes SLA reporting, webhook integrations, and role-based incident triage.',
    array['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    'https://pulseops-demo.example.com',
    'https://github.com/balaji/pulseops',
    true,
    array['Sub-200ms live event propagation via Supabase Realtime', 'Granular PostgreSQL RLS policies per organization', 'Automated PDF SLA exports'],
    1
  ),
  (
    'VaultGuard IAM & Audit Portal',
    'vaultguard-iam-audit',
    'Security',
    'Zero-trust credential lifecycle tracker and compliance audit analyzer for cloud teams.',
    'VaultGuard ingests IAM policy snapshots, flags overly permissive roles, and generates prioritized remediation checklists with immutable audit logs.',
    array['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'React'],
    'https://vaultguard-demo.example.com',
    'https://github.com/balaji/vaultguard',
    true,
    array['Detects 35+ IAM misconfiguration patterns', 'Immutable Postgres audit trail', 'Containerized deployment with CI checks'],
    2
  ),
  (
    'DevForge Collaborative Snippets',
    'devforge-snippets',
    'Web App',
    'Keyboard-first developer knowledge base with instant full-text search and versioned gists.',
    'Built with Postgres tsvector full-text indexing and optimistic UI updates so engineering teams can organize architecture notes, SQL queries, and runbooks.',
    array['Next.js', 'TypeScript', 'Supabase', 'Postgres FTS'],
    'https://devforge-demo.example.com',
    'https://github.com/balaji/devforge',
    false,
    array['Postgres GIN-indexed instant search', 'Command-palette navigation', 'Markdown + syntax highlighting'],
    3
  ),
  (
    'FinTrack Ledger Engine',
    'fintrack-ledger-engine',
    'Backend',
    'Double-entry personal & team expense ledger API with deterministic reconciliation.',
    'A strict transactional backend built in Java & PostgreSQL ensuring balanced ledger entries, idempotent webhook processing, and monthly analytics.',
    array['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    'https://fintrack-demo.example.com',
    'https://github.com/balaji/fintrack',
    false,
    array['Serializable transaction isolation for ledger safety', 'Idempotency keys on all mutation endpoints', 'OpenAPI 3.1 documentation'],
    4
  )
) as p(title, slug, category, summary, description, tech_stack, live_url, repo_url, featured, highlights, sort_order)
where not exists (select 1 from public.projects);

insert into public.resume_entries (entry_type, title, organization, location, period, description, highlights, sort_order)
select * from (values
  (
    'experience',
    'Full-Stack Software Engineer',
    'CloudScale Systems',
    'Remote / Bengaluru',
    '2025 - Present',
    'Leading frontend architecture and Supabase/PostgreSQL backend services for customer-facing analytics products.',
    array['Reduced dashboard query latency by 58% through composite Postgres indexes and RPC functions', 'Built reusable React + TypeScript component library used across 4 product squads', 'Implemented end-to-end RLS security rules and automated integration checks'],
    1
  ),
  (
    'experience',
    'Software Engineering Intern',
    'NexaTech Labs',
    'Chennai, India',
    '2024 - 2025',
    'Developed internal developer portals, REST APIs, and automated deployment workflows.',
    array['Shipped FastAPI microservices containerized with Docker', 'Automated CI/CD test pipelines cutting release verification time in half'],
    2
  ),
  (
    'education',
    'B.E. in Computer Science and Engineering (Cyber Security)',
    'New Prince Shri Bhavani College of Engineering and Technology',
    'Chennai, India',
    'Pursuing',
    'Focusing on network security, web application security, vulnerability assessment, programming, and database management.',
    array['Hands-on practice with Burp Suite, Nmap, Ghidra, Apktool, and Hydra', 'Active participant in Capture The Flag (CTF) competitions, hackathons, and technical events'],
    3
  )
) as r(entry_type, title, organization, location, period, description, highlights, sort_order)
where not exists (select 1 from public.resume_entries);
