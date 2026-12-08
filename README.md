# trello_practice

Pet project to practice React, Typescript, HTML/CSS.

The data base schema in Supabase.

Install:
npm i @tanstack/react-query
npm install @supabase/supabase-js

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
