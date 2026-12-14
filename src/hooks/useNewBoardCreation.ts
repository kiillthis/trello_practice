import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBoard } from "../api/boards";

export default function useNewBoardCreation() {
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
