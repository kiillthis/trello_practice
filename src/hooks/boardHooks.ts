import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import getBoards, { createBoard, deleteBoard, editBoard } from "../api/boards";

export function useBoards() {
  return useQuery({
    queryKey: ["boards"],
    queryFn: getBoards,
  });
}

export function useDeleteBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["boards"],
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
        queryKey: ["boards"],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}

export function useNewBoardCreation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
