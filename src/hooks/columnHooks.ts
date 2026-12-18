import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getColumns,
  createColumn,
  deleteColumn,
  editColumn,
} from "../api/columns";
import { keys } from "../api/keys";

export function useColumns(boardId: string) {
  return useQuery({
    queryKey: [keys.columnsByBoard(boardId)],
    queryFn: () => getColumns(boardId),
  });
}

export function useDeleteColumn(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [keys.columnsByBoard(boardId)],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}

export function useEditColumn(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [keys.columnsByBoard(boardId)],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}

export function useCreateColumn(boardId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [keys.columnsByBoard(boardId)],
      });
    },
    onError: (err) => {
      console.error(err);
    },
  });
}
