# Trello Clone

## Stack

Vite + React + TypeScript (strict), React Router, TanStack Query, Supabase, dnd-kit,
React Hook Form + Zod. CSR SPA.

## Commands

- `npm run dev` — dev server

## Architecture

- Layers: component → hook (TanStack Query) → `src/api/` → Supabase.
  Components never import Supabase directly.
- Server data lives in TanStack Query; local UI state in `useState`.
  No Redux/Zustand in MVP.
- Domain types live in `types.ts` inside each feature folder
  (`src/board/types.ts`, `src/column/types.ts`, `src/card/types.ts`).

## Conventions

- Props typed with `interface`; no `any`.
- Domain naming: Board, Column, Card (not Task).
- Reusable: EditableTitle, ConfirmDialog, Spinner, ErrorMessage, EmptyState.
- Ordering uses `position` (double precision, fractional indexing).

## Git

- Conventional Commits (`feat:`, `fix:`, `chore:`), feature branches → PR into `dev`.
