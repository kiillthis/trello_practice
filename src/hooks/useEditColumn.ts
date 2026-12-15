import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editColumn } from "../api/columns";

export default function useEditColumn(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editColumn,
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
