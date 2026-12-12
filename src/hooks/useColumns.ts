import { useQuery } from "@tanstack/react-query";
import getColumns from "../api/columns";

export default function useColumns(boardId: string) {
  return useQuery({
    queryKey: ["columns", boardId],
    queryFn: () => getColumns(boardId),
  });
}
