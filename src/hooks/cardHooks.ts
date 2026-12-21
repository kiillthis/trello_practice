import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard, deleteCard, editCard, type EditCard } from "../api/cards";
import { keys } from "../api/keys";
import type { Column } from "../column/types";
import type { Card } from "../card/types";

export function useDeleteCard(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: keys.columnsByBoard(boardId),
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
        queryKey: keys.columnsByBoard(boardId),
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
        queryKey: keys.columnsByBoard(boardId),
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}

export function useMoveCard(boardId: string) {
  const queryClient = useQueryClient();
  const key = keys.columnsByBoard(boardId);

  return useMutation({
    mutationFn: editCard,

    onMutate: async ({ cardId, card }: EditCard) => {
      await queryClient.cancelQueries({ queryKey: key });

      const previous = queryClient.getQueryData<Column[]>(key);

      queryClient.setQueryData<Column[]>(key, (old) => {
        if (!old) return old;

        const movedCard = old
          .flatMap((column) => column.cards)
          .find((c) => c.id === cardId);
        if (!movedCard) return old;

        const updatedCard = { ...movedCard, ...card };

        return old.map((column) => {
          const cards = column.cards.filter((c) => c.id !== cardId);

          if (column.id === updatedCard.column_id) {
            cards.push(updatedCard);
            cards.sort((a, b) => a.position - b.position);
          }

          return { ...column, cards };
        });
      });

      return { previous };
    },

    onError: (err, _variables, context) => {
      console.error(err);
      if (context?.previous) {
        queryClient.setQueryData(key, context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: key });
    },
  });
}
