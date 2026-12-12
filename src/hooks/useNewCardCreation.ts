import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard } from "../api/cards";

export default function useNewCardCreation(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
