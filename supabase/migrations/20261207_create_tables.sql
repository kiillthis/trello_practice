create table boards (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table "columns" (
  id uuid primary key default gen_random_uuid(),
  board_id uuid not null references boards (id) on delete restrict,
  title text not null,
  position double precision not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  column_id uuid not null references "columns" (id) on delete restrict,
  title text not null,
  description text,
  due_date date,
  position double precision not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index columns_board_id_idx on "columns" (board_id);
create index cards_column_id_idx on cards (column_id);