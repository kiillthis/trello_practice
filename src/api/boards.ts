import { supabase } from "./supabase";
import type { Board } from "../board/types";

export default async function getBoards(): Promise<Board[]> {
  const { data, error } = await supabase
    .from("boards")
    .select("*")
    .order("created_at");

  if (error) {
    throw error;
  }

  return data;
}

export async function createBoard(boardTitle: string): Promise<Board> {
  const { data, error } = await supabase
    .from("boards")
    .insert({ title: boardTitle })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}
