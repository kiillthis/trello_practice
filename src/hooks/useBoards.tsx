import { useQuery } from "@tanstack/react-query";
import getBoards from "../api/boards";

export default function useBoards() {
  return useQuery({
    queryKey: ["board"],
    queryFn: getBoards,
  });
}
