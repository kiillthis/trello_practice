import type { Card } from "../card/types";
import { supabase } from "./supabase";

export interface NewCard {
  card: Pick<Card, "title" | "position">;
  columnId: string;
}
export async function createCard({ card, columnId }: NewCard) {
  const { data, error } = await supabase.from("cards").insert({
    column_id: columnId,
    title: card.title,
    // description: card.description,
    // due_date: card.due_date,
    position: card.position,
  });

  if (error) {
    throw error;
  }

  return data;
}
