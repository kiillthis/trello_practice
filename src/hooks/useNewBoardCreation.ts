import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBoard } from "../api/boards";
import type { NavigateFunction } from "react-router";

export default function useNewBoardCreation(navigate: NavigateFunction) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBoard,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
      navigate(`/boards/${data[0].id}`);
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
