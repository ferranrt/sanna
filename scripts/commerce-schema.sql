-- Commerce lives in its own schema. The app connects as postgres.
-- anon/authenticated must not reach these tables through the Data API.

create schema if not exists commerce;

revoke all on schema commerce from public, anon, authenticated;
grant usage on schema commerce to postgres;

create table if not exists commerce.settings (
  id smallint primary key default 1 check (id = 1),
  shipping_cents integer not null default 495 check (shipping_cents >= 0),
  hold_minutes integer not null default 10 check (hold_minutes > 0),
  cancel_hours integer not null default 24 check (cancel_hours >= 0),
  reminder_hours integer not null default 24 check (reminder_hours >= 0)
);

insert into commerce.settings (id) values (1)
on conflict (id) do nothing;

create table if not exists commerce.resources (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  active boolean not null default true
);

insert into commerce.resources (slug, name)
values ('agenda-sanna', 'Agenda Sanna')
on conflict (slug) do nothing;

create table if not exists commerce.categories (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  kind text not null check (kind in ('treatment', 'product', 'gift', 'ritual')),
  sort_order integer not null default 0
);

create table if not exists commerce.products (
  id bigint generated always as identity primary key,
  slug text not null unique,
  type text not null check (type in ('physical', 'bookable', 'gift_card')),
  name text not null,
  summary text not null default '',
  description text not null default '',
  extra_info text not null default '',
  price_cents integer not null check (price_cents >= 0),
  sale_price_cents integer check (sale_price_cents is null or sale_price_cents >= 0),
  duration_minutes integer check (duration_minutes is null or duration_minutes > 0),
  resource_id bigint references commerce.resources (id),
  allow_pay_at_center boolean not null default false,
  pickup_enabled boolean not null default true,
  shipping_enabled boolean not null default true,
  published boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_resource_id_idx on commerce.products (resource_id);
create index if not exists products_type_published_idx on commerce.products (type, published);

create table if not exists commerce.product_categories (
  product_id bigint not null references commerce.products (id) on delete cascade,
  category_id bigint not null references commerce.categories (id) on delete cascade,
  primary key (product_id, category_id)
);

create index if not exists product_categories_category_id_idx
  on commerce.product_categories (category_id);

create table if not exists commerce.product_images (
  id bigint generated always as identity primary key,
  product_id bigint not null references commerce.products (id) on delete cascade,
  path text not null,
  alt text not null default '',
  sort_order integer not null default 0
);

create index if not exists product_images_product_id_idx
  on commerce.product_images (product_id);

create table if not exists commerce.product_cross_sells (
  product_id bigint not null references commerce.products (id) on delete cascade,
  related_product_id bigint not null references commerce.products (id) on delete cascade,
  primary key (product_id, related_product_id),
  check (product_id <> related_product_id)
);

create index if not exists product_cross_sells_related_idx
  on commerce.product_cross_sells (related_product_id);

create table if not exists commerce.inventory (
  product_id bigint primary key references commerce.products (id) on delete cascade,
  stock integer not null default 0 check (stock >= 0),
  low_stock_threshold integer not null default 3 check (low_stock_threshold >= 0)
);

create table if not exists commerce.weekly_hours (
  id bigint generated always as identity primary key,
  resource_id bigint not null references commerce.resources (id) on delete cascade,
  weekday smallint not null check (weekday between 0 and 6),
  opens_at time not null,
  closes_at time not null,
  check (closes_at > opens_at),
  unique (resource_id, weekday, opens_at)
);

create index if not exists weekly_hours_resource_id_idx
  on commerce.weekly_hours (resource_id);

create table if not exists commerce.availability_exceptions (
  id bigint generated always as identity primary key,
  resource_id bigint not null references commerce.resources (id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  kind text not null check (kind in ('closed', 'open')),
  note text not null default '',
  check (ends_at > starts_at)
);

create index if not exists availability_exceptions_resource_idx
  on commerce.availability_exceptions (resource_id, starts_at);

create table if not exists commerce.customers (
  id bigint generated always as identity primary key,
  email text not null unique,
  phone text not null default '',
  name text not null default '',
  password_hash text,
  created_at timestamptz not null default now()
);

create table if not exists commerce.customer_sessions (
  id bigint generated always as identity primary key,
  customer_id bigint not null references commerce.customers (id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists customer_sessions_customer_id_idx
  on commerce.customer_sessions (customer_id);

create table if not exists commerce.staff_users (
  id bigint generated always as identity primary key,
  email text not null unique,
  name text not null default '',
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists commerce.staff_sessions (
  id bigint generated always as identity primary key,
  staff_user_id bigint not null references commerce.staff_users (id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists staff_sessions_staff_user_id_idx
  on commerce.staff_sessions (staff_user_id);

create table if not exists commerce.carts (
  id bigint generated always as identity primary key,
  token_hash text not null unique,
  customer_id bigint references commerce.customers (id) on delete set null,
  fulfillment text check (fulfillment in ('pickup', 'shipping')),
  gift boolean not null default false,
  gift_recipient_name text not null default '',
  gift_recipient_email text not null default '',
  gift_message text not null default '',
  gift_card_code_hash text,
  updated_at timestamptz not null default now()
);

create index if not exists carts_customer_id_idx on commerce.carts (customer_id);

create table if not exists commerce.cart_items (
  id bigint generated always as identity primary key,
  cart_id bigint not null references commerce.carts (id) on delete cascade,
  product_id bigint not null references commerce.products (id),
  quantity integer not null default 1 check (quantity > 0),
  booking_starts_at timestamptz,
  unique (cart_id, product_id, booking_starts_at)
);

create index if not exists cart_items_cart_id_idx on commerce.cart_items (cart_id);
create index if not exists cart_items_product_id_idx on commerce.cart_items (product_id);

create table if not exists commerce.orders (
  id bigint generated always as identity primary key,
  public_id text not null unique,
  customer_id bigint references commerce.customers (id) on delete set null,
  email text not null,
  phone text not null,
  name text not null,
  status text not null check (status in (
    'pending_payment', 'paid', 'pay_at_center', 'fulfilled', 'cancelled'
  )),
  fulfillment text check (fulfillment in ('pickup', 'shipping', 'none')),
  shipping_name text not null default '',
  shipping_address text not null default '',
  shipping_city text not null default '',
  shipping_postal_code text not null default '',
  gift boolean not null default false,
  gift_recipient_name text not null default '',
  gift_recipient_email text not null default '',
  gift_message text not null default '',
  subtotal_cents integer not null check (subtotal_cents >= 0),
  shipping_cents integer not null default 0 check (shipping_cents >= 0),
  discount_cents integer not null default 0 check (discount_cents >= 0),
  total_cents integer not null check (total_cents >= 0),
  payment_method text not null check (payment_method in ('stripe', 'center', 'gift_card')),
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_customer_id_idx on commerce.orders (customer_id);
create index if not exists orders_email_idx on commerce.orders (email);
create index if not exists orders_status_idx on commerce.orders (status);

create table if not exists commerce.order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references commerce.orders (id) on delete cascade,
  product_id bigint references commerce.products (id) on delete set null,
  name text not null,
  product_type text not null,
  quantity integer not null check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0),
  booking_starts_at timestamptz
);

create index if not exists order_items_order_id_idx on commerce.order_items (order_id);
create index if not exists order_items_product_id_idx on commerce.order_items (product_id);

create table if not exists commerce.slot_holds (
  id bigint generated always as identity primary key,
  resource_id bigint not null references commerce.resources (id),
  product_id bigint not null references commerce.products (id),
  cart_id bigint references commerce.carts (id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create index if not exists slot_holds_resource_starts_idx
  on commerce.slot_holds (resource_id, starts_at);
create index if not exists slot_holds_cart_id_idx on commerce.slot_holds (cart_id);
create index if not exists slot_holds_expires_at_idx on commerce.slot_holds (expires_at);
create index if not exists slot_holds_cart_product_starts_idx
  on commerce.slot_holds (cart_id, product_id, starts_at);

create table if not exists commerce.bookings (
  id bigint generated always as identity primary key,
  order_id bigint not null references commerce.orders (id) on delete cascade,
  product_id bigint references commerce.products (id) on delete set null,
  resource_id bigint not null references commerce.resources (id),
  customer_id bigint references commerce.customers (id) on delete set null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null check (status in (
    'held', 'confirmed', 'completed', 'cancelled', 'no_show'
  )),
  payment_status text not null check (payment_status in (
    'unpaid', 'paid', 'pay_at_center'
  )),
  reminder_sent_at timestamptz,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create index if not exists bookings_order_id_idx on commerce.bookings (order_id);
create index if not exists bookings_product_id_idx on commerce.bookings (product_id);
create index if not exists bookings_resource_starts_idx
  on commerce.bookings (resource_id, starts_at);
create index if not exists bookings_customer_id_idx on commerce.bookings (customer_id);

create unique index if not exists bookings_resource_slot_active_idx
  on commerce.bookings (resource_id, starts_at)
  where status in ('held', 'confirmed');

create table if not exists commerce.payments (
  id bigint generated always as identity primary key,
  order_id bigint not null references commerce.orders (id) on delete cascade,
  provider text not null,
  provider_ref text,
  status text not null check (status in ('pending', 'paid', 'failed', 'refunded')),
  amount_cents integer not null check (amount_cents >= 0),
  raw jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists payments_order_id_idx on commerce.payments (order_id);
create unique index if not exists payments_provider_ref_idx
  on commerce.payments (provider, provider_ref)
  where provider_ref is not null;

create table if not exists commerce.gift_cards (
  id bigint generated always as identity primary key,
  code_hash text not null unique,
  code_last4 text not null,
  code_plain text,
  initial_cents integer not null check (initial_cents > 0),
  balance_cents integer not null check (balance_cents >= 0),
  purchaser_email text not null,
  recipient_email text not null default '',
  recipient_name text not null default '',
  message text not null default '',
  order_id bigint references commerce.orders (id) on delete set null,
  status text not null check (status in ('pending', 'active', 'redeemed', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table commerce.gift_cards add column if not exists code_plain text;

create index if not exists gift_cards_order_id_idx on commerce.gift_cards (order_id);

create table if not exists commerce.gift_card_ledger (
  id bigint generated always as identity primary key,
  gift_card_id bigint not null references commerce.gift_cards (id) on delete cascade,
  order_id bigint references commerce.orders (id) on delete set null,
  amount_cents integer not null,
  created_at timestamptz not null default now()
);

create index if not exists gift_card_ledger_gift_card_id_idx
  on commerce.gift_card_ledger (gift_card_id);
create index if not exists gift_card_ledger_order_id_idx
  on commerce.gift_card_ledger (order_id);

create table if not exists commerce.reviews (
  id bigint generated always as identity primary key,
  product_id bigint not null references commerce.products (id) on delete cascade,
  order_id bigint not null references commerce.orders (id) on delete cascade,
  customer_id bigint references commerce.customers (id) on delete set null,
  author_name text not null,
  rating smallint not null check (rating between 1 and 5),
  body text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  unique (order_id, product_id)
);

create index if not exists reviews_product_id_idx on commerce.reviews (product_id);
create index if not exists reviews_status_idx on commerce.reviews (status);

create table if not exists commerce.review_invites (
  id bigint generated always as identity primary key,
  token_hash text not null unique,
  token_plain text not null,
  order_id bigint not null references commerce.orders (id) on delete cascade,
  product_id bigint not null references commerce.products (id) on delete cascade,
  customer_id bigint references commerce.customers (id) on delete set null,
  email text not null,
  author_name text not null default '',
  used_at timestamptz,
  email_sent_at timestamptz,
  created_at timestamptz not null default now(),
  unique (order_id, product_id)
);

create index if not exists review_invites_order_id_idx
  on commerce.review_invites (order_id);
create index if not exists review_invites_product_id_idx
  on commerce.review_invites (product_id);
create index if not exists review_invites_customer_id_idx
  on commerce.review_invites (customer_id);

do $$
declare
  t text;
begin
  foreach t in array array[
    'settings',
    'resources',
    'categories',
    'products',
    'product_categories',
    'product_images',
    'product_cross_sells',
    'inventory',
    'weekly_hours',
    'availability_exceptions',
    'customers',
    'customer_sessions',
    'staff_users',
    'staff_sessions',
    'carts',
    'cart_items',
    'orders',
    'order_items',
    'slot_holds',
    'bookings',
    'payments',
    'gift_cards',
    'gift_card_ledger',
    'reviews',
    'review_invites'
  ]
  loop
    execute format('alter table commerce.%I enable row level security', t);
    execute format('revoke all on table commerce.%I from public, anon, authenticated', t);
  end loop;
end $$;

revoke all on all sequences in schema commerce from public, anon, authenticated;
