import type { Card } from "../card/types";

export interface Column {
  id: string;
  title: string;
  position: number;
  created_at: string;
  updated_at: string;
  cards: Card[];
}
