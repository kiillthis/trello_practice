# trello_practice

A Trello-like task board built as a pet project to practice React and TypeScript.

## Tech stack

- **React 19 + TypeScript** (strict) — UI
- **Vite** — dev server and build
- **TanStack Query** — server state: fetching, caching, loading and error states
- **Supabase** — PostgreSQL database and API
- **CSS Modules** — component-scoped styles

## Getting started

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Supabase URL and key
3. Run `supabase/migrations/*.sql` and `supabase/seed.sql` in the Supabase SQL Editor
4. `npm run dev`

```mermaid
erDiagram
    BOARDS ||--o{ COLUMNS : contains
    COLUMNS ||--o{ CARDS : contains

    BOARDS {
        uuid id PK
        text title "not null"
        timestamptz created_at "default now()"
        timestamptz updated_at "default now()"
    }

    COLUMNS {
        uuid id PK
        uuid board_id FK "-> boards.id, ON DELETE RESTRICT"
        text title "not null"
        float8 position "not null, fractional"
        timestamptz created_at "default now()"
        timestamptz updated_at "default now()"
    }

    CARDS {
        uuid id PK
        uuid column_id FK "-> columns.id, ON DELETE RESTRICT"
        text title "not null"
        text description "nullable"
        date due_date "nullable"
        float8 position "not null, fractional"
        timestamptz created_at "default now()"
        timestamptz updated_at "default now()"
    }
```
