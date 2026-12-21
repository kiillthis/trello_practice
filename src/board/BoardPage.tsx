import { useColumns } from "../hooks/columnHooks";
import ColumnList from "../column/ColumnList";
import ErrorMessage from "../ui/ErrorMessage";
import EmptyState from "../ui/EmptyState";
import Spinner from "../ui/Spinner";
import styles from "./BoardPage.module.css";
import { DragDropProvider } from "@dnd-kit/react";
import { isSortable } from "@dnd-kit/react/sortable";
import { calculateNewCardDBPosition } from "../utils/calculatePosition";
import { useMoveCard } from "../hooks/cardHooks";
import { useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { Column } from "../column/types";
import { keys } from "../api/keys";

export interface BoardPageProps {
  boardId: string;
}

function BoardPage({ boardId }: BoardPageProps) {
  const { isLoading, data: columns, error } = useColumns(boardId);

  const queryClient = useQueryClient();
  const key = keys.columnsByBoard(boardId);

  const { mutate } = useMoveCard(boardId);
  const snapshot = useRef(structuredClone(columns));

  if (error) return <ErrorMessage />;
  if (isLoading) return <Spinner />;
  if (!columns) return <EmptyState />;

  return (
    <DragDropProvider
      onDragStart={() => {
        snapshot.current = structuredClone(columns);
      }}
      onDragOver={(event) => {
        const { source } = event.operation;

        if (source?.type !== "card") return;

        if (isSortable(source)) {
          const cardId = source.id;

          const targetColumnId = source.group;
          if (typeof targetColumnId !== "string") return;

          queryClient.setQueryData<Column[]>(key, (old) => {
            if (!old) return old;

            const movedCard = old
              .flatMap((column) => column.cards)
              .find((c) => c.id === cardId);
            if (!movedCard) return old;

            const updatedCard = { ...movedCard, column_id: targetColumnId };

            return old.map((column) => {
              const cards = column.cards.filter((c) => c.id !== cardId);

              if (column.id === updatedCard.column_id) {
                cards.splice(source.index, 0, updatedCard);
              }

              return { ...column, cards };
            });
          });
        }
      }}
      onDragEnd={(event) => {
        if (event.canceled) {
          queryClient.setQueryData(key, snapshot.current);
          return;
        }

        const { source } = event.operation;

        if (source?.type !== "card") return;

        if (isSortable(source)) {
          const { initialIndex, index, initialGroup, group } = source;

          const columnsFromCache = queryClient.getQueryData<Column[]>(key);

          const targetColumnId = group;
          if (typeof targetColumnId !== "string") return;

          if (!columnsFromCache) return;

          if (initialGroup === targetColumnId && initialIndex === index) return;

          const targetCol = columnsFromCache.find(
            (c) => c.id === targetColumnId,
          );
          if (!targetCol) return;

          const cards = targetCol.cards;

          const card = cards.find((c) => c.id === source.id);

          if (!card) return;

          const newDBPosition = calculateNewCardDBPosition(
            cards,
            cards.indexOf(card),
          );

          mutate({
            cardId: card.id,
            card: {
              position: newDBPosition,
              column_id: targetColumnId,
            },
          });
        }
      }}
    >
      <div className={styles.boardPage}>
        <ColumnList columns={columns} boardId={boardId} />
      </div>
    </DragDropProvider>
  );
}

export default BoardPage;
