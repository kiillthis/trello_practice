import type { Card } from "../card/types";
import { supabase } from "./supabase";

export interface NewCard {
  card: Pick<Card, "title" | "position">;
  columnId: string;
}

export interface EditCard {
  card: Pick<Card, "title" | "id">;
  boardId: string;
}
export async function createCard({ card, columnId }: NewCard) {
  const { data, error } = await supabase.from("cards").insert({
    column_id: columnId,
    title: card.title,
    position: card.position,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function editCard({ card }: EditCard) {
  const { data, error } = await supabase
    .from("cards")
    .update(card)
    .eq("id", card.id);

  if (error) {
    throw error;
  }

  return data;
}
