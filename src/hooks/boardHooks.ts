import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getBoards, createBoard, deleteBoard, editBoard } from "../api/boards";
import { keys } from "../api/keys";

export function useBoards() {
  return useQuery({
    queryKey: keys.boards,
    queryFn: getBoards,
  });
}

export function useDeleteBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [keys.boards],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}

export function useEditBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [keys.boards],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}

export function useCreateBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [keys.boards] });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
