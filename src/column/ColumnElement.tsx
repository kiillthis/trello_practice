import CardList from "../card/CardList";
import type { Column } from "./types";
import styles from "./ColumnElement.module.css";
import EditableTitle from "../ui/EditableTitle";
import AddCard from "../card/AddCard";
import calculateNewCardPosition from "../utils/calculatePosition";
import { useEditColumn } from "../hooks/columnHooks";
import AdditionalMenu from "../ui/AdditionalMenu";
import { useDeleteColumn } from "../hooks/columnHooks";
import { CollisionPriority } from "@dnd-kit/abstract";
import { useSortable } from "@dnd-kit/react/sortable";

export interface ColumnProps {
  column: Column;
  boardId: string;
  index: number;
}

function ColumnElement({ column, boardId, index }: ColumnProps) {
  const { mutate } = useEditColumn(boardId);
  const { mutate: deleteColumn } = useDeleteColumn(boardId);
  const { ref, handleRef } = useSortable({
    id: column.id,
    index,
    type: "column",
    accept: ["card", "column"],
    collisionPriority: CollisionPriority.Low,
  });

  function buildNewColumn(newTitle: string) {
    return {
      column: {
        title: newTitle,
      },
      columnId: column.id,
    };
  }
  return (
    <div className={styles.columnElement} ref={ref}>
      <div className={styles.columnElementHeader} ref={handleRef}>
        <EditableTitle
          title={column.title}
          onSubmit={(title) => mutate(buildNewColumn(title))}
        />
        <AdditionalMenu
          ariaLabel="Delete column"
          text={"Are you sure you want to remove the column with its content?"}
          onSubmit={() => deleteColumn(column.id)}
        />
      </div>
      <CardList cardList={column.cards} boardId={boardId} />
      <AddCard
        columnId={column.id}
        newPosition={calculateNewCardPosition(
          column.cards.map((c) => c.position),
        )}
        boardId={boardId}
      />
    </div>
  );
}

export default ColumnElement;
