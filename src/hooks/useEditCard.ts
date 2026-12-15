import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editCard } from "../api/cards";

export default function useEditCard(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editCard,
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
