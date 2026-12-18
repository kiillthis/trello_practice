import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard, deleteCard, editCard } from "../api/cards";
import { keys } from "../api/keys";

export function useDeleteCard(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [keys.columnsByBoard(boardId)],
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
        queryKey: [keys.columnsByBoard(boardId)],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}

export function useCreateCard(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [keys.columnsByBoard(boardId)],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
