import type { Column } from "../column/types";
import { supabase } from "./supabase";

export interface NewColumn {
  column: Pick<Column, "title" | "position">;
  boardId: string;
}

export interface EditColumn {
  column: Partial<Pick<Column, "title" | "position">>;
  columnId: string;
}

export async function getColumns(boardId: string): Promise<Column[]> {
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

export async function createColumn({ column, boardId }: NewColumn) {
  const { data, error } = await supabase.from("columns").insert({
    board_id: boardId,
    title: column.title,
    position: column.position,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function editColumn({ column, columnId }: EditColumn) {
  const { data, error } = await supabase
    .from("columns")
    .update(column)
    .eq("id", columnId);

  if (error) {
    throw error;
  }

  return data;
}

export async function deleteColumn(columnId: string) {
  const { data, error } = await supabase
    .from("columns")
    .delete()
    .eq("id", columnId);

  if (error) {
    throw error;
  }

  return data;
}
