import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard } from "../api/cards";

export default function useNewCardCreations(boardId: string) {
  const queryCLient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      console.log("New card created");
      queryCLient.invalidateQueries({ queryKey: ["columns", boardId] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  return [mutate];
}
