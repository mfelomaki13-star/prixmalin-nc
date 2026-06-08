-- ============================================================
-- PrixMalin NC — Schéma SQL Supabase
-- ============================================================

-- Extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ============================================================
-- TABLE: users (profils utilisateurs)
-- ============================================================
create table public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null unique,
  first_name text,
  last_name text,
  sector text default 'Grand Nouméa',
  avatar_url text,
  plan text not null default 'free' check (plan in ('free', 'standard', 'premium', 'vip')),
  plan_expires_at timestamptz,
  stripe_customer_id text unique,
  notif_email boolean default true,
  notif_push boolean default true,
  notif_sms boolean default false,
  notif_weekly boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS
alter table public.users enable row level security;

create policy "Users can view their own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.users for update
  using (auth.uid() = id);

-- Trigger: auto-create user profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, first_name, last_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'first_name',
    new.raw_user_meta_data->>'last_name'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- TABLE: products (catalogue produits)
-- ============================================================
create table public.products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  brand text,
  category text not null,
  barcode text unique,
  image_url text,
  unit text default 'unité',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index products_name_idx on public.products using gin(to_tsvector('french', name));
create index products_category_idx on public.products(category);
create index products_barcode_idx on public.products(barcode);

-- RLS: produits visibles par tous
alter table public.products enable row level security;

create policy "Products are viewable by everyone"
  on public.products for select
  using (true);

-- ============================================================
-- TABLE: stores (magasins)
-- ============================================================
create table public.stores (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  chain text not null,
  sector text not null,
  address text,
  lat numeric(10, 7),
  lng numeric(10, 7),
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table public.stores enable row level security;

create policy "Stores are viewable by everyone"
  on public.stores for select
  using (true);

-- ============================================================
-- TABLE: prices (historique des prix)
-- ============================================================
create table public.prices (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade not null,
  store_id uuid references public.stores(id) on delete cascade not null,
  price numeric(10, 2) not null check (price > 0),
  is_promo boolean default false,
  promo_label text,
  recorded_at timestamptz default now()
);

create index prices_product_store_idx on public.prices(product_id, store_id);
create index prices_recorded_at_idx on public.prices(recorded_at desc);

alter table public.prices enable row level security;

create policy "Prices are viewable by everyone"
  on public.prices for select
  using (true);

-- ============================================================
-- TABLE: lists (listes de courses)
-- ============================================================
create table public.lists (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  name text not null default 'Ma liste',
  sector text,
  is_default boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.lists enable row level security;

create policy "Users can manage their own lists"
  on public.lists for all
  using (auth.uid() = user_id);

-- ============================================================
-- TABLE: list_items (produits dans une liste)
-- ============================================================
create table public.list_items (
  id uuid default uuid_generate_v4() primary key,
  list_id uuid references public.lists(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade,
  custom_name text,
  quantity integer default 1 check (quantity > 0),
  is_checked boolean default false,
  created_at timestamptz default now()
);

alter table public.list_items enable row level security;

create policy "Users can manage items in their lists"
  on public.list_items for all
  using (
    exists (
      select 1 from public.lists
      where lists.id = list_items.list_id
      and lists.user_id = auth.uid()
    )
  );

-- ============================================================
-- TABLE: alerts (alertes de prix)
-- ============================================================
create table public.alerts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade,
  store_id uuid references public.stores(id) on delete set null,
  custom_product_name text,
  target_price numeric(10, 2) not null check (target_price > 0),
  current_price numeric(10, 2),
  is_active boolean default true,
  is_triggered boolean default false,
  triggered_at timestamptz,
  notif_email boolean default true,
  notif_push boolean default true,
  notif_sms boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index alerts_user_id_idx on public.alerts(user_id);
create index alerts_product_id_idx on public.alerts(product_id);

alter table public.alerts enable row level security;

create policy "Users can manage their own alerts"
  on public.alerts for all
  using (auth.uid() = user_id);

-- ============================================================
-- TABLE: subscriptions (abonnements)
-- ============================================================
create table public.subscriptions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null unique,
  plan text not null check (plan in ('standard', 'premium', 'vip')),
  status text not null default 'active' check (status in ('active', 'cancelled', 'past_due', 'trialing')),
  stripe_subscription_id text unique,
  stripe_price_id text,
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean default false,
  cancelled_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.subscriptions enable row level security;

create policy "Users can view their own subscription"
  on public.subscriptions for select
  using (auth.uid() = user_id);

-- ============================================================
-- DONNÉES DE TEST (stores)
-- ============================================================
insert into public.stores (name, chain, sector, address) values
  ('Carrefour Ducos', 'Carrefour', 'Grand Nouméa', 'Zone industrielle Ducos'),
  ('Casino Nouméa Centre', 'Casino', 'Grand Nouméa', 'Centre-ville Nouméa'),
  ('Géant Casino Dumbéa', 'Géant', 'Dumbéa', 'Dumbéa-sur-Mer'),
  ('Leader Price Rivière-Salée', 'Leader Price', 'Grand Nouméa', 'Rivière-Salée'),
  ('Jumbo Score Katiramona', 'Jumbo Score', 'Grand Nouméa', 'Katiramona'),
  ('Hyper U Päita', 'Hyper U', 'Päita', 'Centre commercial Päita');
