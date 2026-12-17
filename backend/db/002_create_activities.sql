create table sports (
  sport_id text primary key,
  name text not null unique
);

insert into sports (sport_id, name) values
  ('run', 'Running'),
  ('hike', 'Hiking'),
  ('climb', 'Climbing'),
  ('swim', 'Swimming'),
  ('cycle', 'Cycling'),
  ('tennis', 'Tennis');

create table activities (
  activity_id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(user_id) on delete cascade,
  sport_id text not null references sports(sport_id),
  started_at timestamptz not null,
  duration_seconds integer not null check (duration_seconds > 0),
  distance_m integer check (distance_m >= 0),
  elevation_gain_m integer check (elevation_gain_m >= 0),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index activities_user_started_idx
  on activities (user_id, started_at desc);

alter table sports enable row level security;
alter table activities enable row level security;