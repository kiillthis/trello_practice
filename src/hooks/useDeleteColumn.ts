import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteColumn } from "../api/columns";

export default function useDeleteColumn(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["columns", boardId],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
