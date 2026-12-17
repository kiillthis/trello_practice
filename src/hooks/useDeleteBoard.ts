import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBoard } from "../api/boards";

export default function useDeleteBoard() {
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
