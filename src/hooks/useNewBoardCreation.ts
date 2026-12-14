import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBoard } from "../api/boards";
import { useNavigate } from "react-router";

export default function useNewBoardCreation() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBoard,
    onSuccess: (board) => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
      navigate(`/boards/${board.id}`);
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
