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

export interface BoardPageProps {
  boardId: string;
}

function BoardPage({ boardId }: BoardPageProps) {
  const { isLoading, data: columns, error } = useColumns(boardId);

  const { mutate } = useMoveCard(boardId);

  if (error) return <ErrorMessage />;
  if (isLoading) return <Spinner />;
  if (!columns) return <EmptyState />;

  return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (event.canceled) {
          return;
        }

        const { source } = event.operation;

        if (isSortable(source)) {
          const { initialIndex, index, initialGroup, group } = source;

          if (initialGroup == null || group == null) return;

          if (initialGroup === group) {
            if (initialIndex === index) {
              return;
            }
            const colIn = columns.findIndex((c) => c.id === initialGroup);
            const cards = [...columns[colIn].cards];

            const [moved] = cards.splice(initialIndex, 1);
            cards.splice(index, 0, moved);
            const newDBPosition = calculateNewCardDBPosition(cards, index);

            mutate({
              cardId: moved.id,
              card: {
                position: newDBPosition,
              },
            });
            return;
          }

          const oldColIn = columns.findIndex(
            (column) => column.id === initialGroup,
          );
          const prevColCards = [...columns[oldColIn].cards];
          const moved = prevColCards[initialIndex];

          const targetColIn = columns.findIndex(
            (column) => column.id === group,
          );

          const cards = [...columns[targetColIn].cards];

          cards.splice(index, 0, moved);

          const newDBPosition = calculateNewCardDBPosition(cards, index);

          mutate({
            cardId: moved.id,
            card: {
              position: newDBPosition,
              column_id: columns[targetColIn].id,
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
