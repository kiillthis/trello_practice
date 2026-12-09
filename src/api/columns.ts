import type { Column } from "../column/types";
import { supabase } from "./supabase";

export default async function getColumns(boardId: string): Promise<Column[]> {
  const { data, error } = await supabase
    .from("columns")
    .select("*, cards (*)")
    .eq("board_id", boardId)
    .order("position")
    .order("position", { referencedTable: "cards" });

  if (error) {
    throw error;
  }

  return data;
}
