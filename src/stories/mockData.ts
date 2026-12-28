import type { Card } from "../card/types";
import type { Column } from "../column/types";

export const fakeCard: Card = {
  id: "id",
  title: "to learn react",
  description: null,
  due_date: null,
  position: 0,
  created_at: "2026-12-01T10:00:00Z",
  updated_at: "2026-12-01T10:00:00Z",
  column_id: "column_id",
};

export function fakeColumn(cards: Card[]): Column {
  return {
    id: "id",
    title: "to do",
    position: 0,
    created_at: "2026-12-01T10:00:00Z",
    updated_at: "2026-12-01T10:00:00Z",
    cards: cards,
  };
}
