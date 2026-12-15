import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editBoard } from "../api/boards";

export default function useEditBoard() {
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
