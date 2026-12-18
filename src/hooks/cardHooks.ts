import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard, deleteCard, editCard } from "../api/cards";

export function useDeleteCard(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCard,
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

export function useEditCard(boardId: string) {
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

export function useNewCardCreation(boardId: string) {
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
