import { useQuery } from "@tanstack/react-query";
import getColumns from "../api/columns";

export default function useColumns(boardId: string) {
  return useQuery({
    queryKey: ["columns"],
    queryFn: () => getColumns(boardId),
  });
}
