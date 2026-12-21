import { useColumns } from "../hooks/columnHooks";
import ColumnList from "../column/ColumnList";
import ErrorMessage from "../ui/ErrorMessage";
import EmptyState from "../ui/EmptyState";
import Spinner from "../ui/Spinner";
import styles from "./BoardPage.module.css";
import { DragDropProvider } from "@dnd-kit/react";
import { isSortable } from "@dnd-kit/react/sortable";
import { calculateNewCardDBPosition } from "../utils/calculatePosition";

export interface BoardPageProps {
  boardId: string;
}

function BoardPage({ boardId }: BoardPageProps) {
  const { isLoading, data: columns, error } = useColumns(boardId);

  if (error) return <ErrorMessage />;
  if (isLoading) return <Spinner />;
  if (!columns) return <EmptyState />;

  const columnsCopy = [...columns];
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

            const currentColumn =
              columns[columns.findIndex((c) => c.id === initialGroup)];

            const [moved] = currentColumn.cards.splice(index, 1);
            currentColumn.cards.splice(initialIndex, 0, moved);
            const newDBPosition = calculateNewCardDBPosition(
              currentColumn.cards,
              index,
            );
            currentColumn.cards[index].position = newDBPosition;
          }

          console.log(`initial group = ${initialGroup}, new group = ${group}`);
          console.log(`initial index = ${initialIndex}, new index = ${index}`);
          console.log("different column");
          // Cross-group transfer
          // const sourceItems = [...items[initialGroup]];
          // const [removed] = sourceItems.splice(initialIndex, 1);
          // const targetItems = [...items[group]];
          // targetItems.splice(index, 0, removed);
          // return {
          //   ...items,
          //   [initialGroup]: sourceItems,
          //   [group]: targetItems,
          // };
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
