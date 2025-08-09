-- Enable extension for UUID generation (usually available on Supabase)
create extension if not exists pgcrypto;

-- Schema: Tours
create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  floorplan_url text,
  created_at timestamptz not null default now()
);

alter table public.tours enable row level security;

drop policy if exists "public can read tours" on public.tours;
create policy "public can read tours"
  on public.tours
  for select
  to anon
  using (true);

-- Schema: Panoramas
create table if not exists public.panoramas (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image_url text not null,
  minimap_x numeric,
  minimap_y numeric,
  tour_id uuid references public.tours(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.panoramas enable row level security;

drop policy if exists "public can read panoramas" on public.panoramas;
create policy "public can read panoramas"
  on public.panoramas
  for select
  to anon
  using (true);

-- Schema: Hotspots
create table if not exists public.hotspots (
  id uuid primary key default gen_random_uuid(),
  panorama_id uuid not null references public.panoramas(id) on delete cascade,
  target_panorama_id uuid not null references public.panoramas(id) on delete cascade,
  icon text not null default 'map-pin',
  label text,
  size integer not null default 32,
  yaw double precision not null default 0,
  pitch double precision not null default 0,
  created_at timestamptz not null default now()
);

alter table public.hotspots enable row level security;

drop policy if exists "public can read hotspots" on public.hotspots;
create policy "public can read hotspots"
  on public.hotspots
  for select
  to anon
  using (true);

-- Seed data ---------------------------------------------------------------
-- Use a DO block for variables and conditional inserts

do $$
declare
  v_tour_id uuid;
  v_p1 uuid;
  v_p2 uuid;
begin
  -- Ensure a tour exists or create one
  select id into v_tour_id from public.tours order by created_at desc limit 1;
  if v_tour_id is null then
    insert into public.tours (name, floorplan_url) values ('Demo Tour', null) returning id into v_tour_id;
  end if;

  -- Create two panoramas if none exists for this tour
  if not exists (select 1 from public.panoramas where tour_id = v_tour_id) then
    insert into public.panoramas (name, image_url, tour_id)
    values ('Panorama 1', 'https://photo-sphere-viewer-data.netlify.app/assets/spheremap.jpg', v_tour_id)
    returning id into v_p1;

    insert into public.panoramas (name, image_url, tour_id)
    values ('Panorama 2', 'https://photo-sphere-viewer-data.netlify.app/assets/spheremap.jpg', v_tour_id)
    returning id into v_p2;

    -- Create two hotspots linking each other
    if v_p1 is not null and v_p2 is not null then
      insert into public.hotspots (panorama_id, target_panorama_id, icon, label, size, yaw, pitch)
      values
        (v_p1, v_p2, 'map-pin', 'Ke Panorama 2', 32, 0, 0),
        (v_p2, v_p1, 'map-pin', 'Ke Panorama 1', 32, 180, 0);
    end if;
  end if;
end $$;
