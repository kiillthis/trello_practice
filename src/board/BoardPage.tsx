import { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import { useColumns, useEditColumn } from "../hooks/columnHooks";
import { useMoveCard } from "../hooks/cardHooks";
import { keys } from "../api/keys";
import type { Column } from "../column/types";
import ColumnList from "../column/ColumnList";
import ErrorMessage from "../ui/ErrorMessage";
import EmptyState from "../ui/EmptyState";
import Spinner from "../ui/Spinner";
import styles from "./BoardPage.module.css";
import { getCardDropResult, getColumnDropPosition } from "../utils/dragResults";

export interface BoardPageProps {
  boardId: string;
}

function BoardPage({ boardId }: BoardPageProps) {
  const { isLoading, data: columns, error } = useColumns(boardId);
  const { mutate } = useMoveCard(boardId);
  const { mutate: moveColumn } = useEditColumn(boardId);
  const queryClient = useQueryClient();
  const key = keys.columnsByBoard(boardId);

  const [dragColumns, setDragColumns] = useState<Column[] | null>(null);
  const dragRef = useRef<Column[] | null>(null);

  function setDrag(next: Column[] | null) {
    dragRef.current = next;
    setDragColumns(next);
  }

  if (error) return <ErrorMessage />;
  if (isLoading) return <Spinner />;
  if (!columns) return <EmptyState />;

  const visibleColumns = dragColumns ?? columns;

  return (
    <DragDropProvider
      onDragStart={() => {
        setDrag(columns);
      }}
      onDragOver={(event) => {
        const { source } = event.operation;
        if (source?.type !== "card") return;

        const old = dragRef.current;
        if (!old) return;

        const cardsByColumn = Object.fromEntries(
          old.map((column) => [column.id, column.cards]),
        );

        const next = move(cardsByColumn, event);
        if (next === cardsByColumn) return;

        setDrag(
          old.map((column) => ({
            ...column,
            cards: next[column.id].map((c) =>
              c.column_id === column.id ? c : { ...c, column_id: column.id },
            ),
          })),
        );
      }}
      onDragEnd={(event) => {
        const finalColumns = dragRef.current;
        const { source } = event.operation;

        if (event.canceled || !finalColumns || !source) {
          setDrag(null);
          return;
        }

        if (source.type === "column") {
          const next = move(columns, event);
          const newPosition =
            next === columns
              ? null
              : getColumnDropPosition(next, String(source.id));

          if (newPosition === null) {
            setDrag(null);
            return;
          }

          queryClient.setQueryData<Column[]>(
            key,
            next.map((c) =>
              c.id === source.id ? { ...c, position: newPosition } : c,
            ),
          );
          setDrag(null);
          moveColumn({
            columnId: String(source.id),
            column: { position: newPosition },
          });
          return;
        }

        if (source.type !== "card") {
          setDrag(null);
          return;
        }

        const result = getCardDropResult(
          columns,
          finalColumns,
          String(source.id),
        );
        if (!result) {
          setDrag(null);
          return;
        }

        queryClient.setQueryData<Column[]>(
          key,
          finalColumns.map((column) =>
            column.id !== result.columnId
              ? column
              : {
                  ...column,
                  cards: column.cards.map((c) =>
                    c.id === source.id
                      ? { ...c, position: result.position }
                      : c,
                  ),
                },
          ),
        );
        setDrag(null);
        mutate({
          cardId: String(source.id),
          card: { position: result.position, column_id: result.columnId },
        });
      }}
    >
      <div className={styles.boardPage}>
        <ColumnList columns={visibleColumns} boardId={boardId} />
      </div>
    </DragDropProvider>
  );
}

export default BoardPage;
