import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createColumn } from "../api/columns";

export default function useNewColumnCreation(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
