import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard } from "../api/cards";

export default function useNewCardCreation(boardId: string) {
  const queryCLient = useQueryClient();
  const hook = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      console.log("New card created");
      queryCLient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  return hook;
}
