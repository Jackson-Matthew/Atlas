create table users (
    user_id uuid primary key default gen_random_uuid(),
    username varchar(255) not null unique,
    email varchar(255) not null unique,
    password_hash varchar(255) not null,
    created_at timestamptz not null default now()
);

alter table users enable row level security;