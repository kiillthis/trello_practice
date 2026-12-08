import { supabase } from "./supabase";

export default async function getBoards() {
  const { data, error } = await supabase.from("boards").select("*");

  if (error) {
    throw error;
  }

  return data;
}
