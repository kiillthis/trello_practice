import CardList from "../card/CardList";
import type { Column } from "./types";
import styles from "./ColumnElement.module.css";
import EditableTitle from "../ui/EditableTitle";
import AddCard from "../card/AddCard";
import calculateNewCardPosition from "../utils/calculatePosition";
import useEditColumn from "../hooks/useEditColumn";

export interface ColumnProps {
  column: Column;
  boardId: string;
}

export interface EditColumn {
  column: Pick<Column, "title">;
  columnId: string;
}

function ColumnElement({ column, boardId }: ColumnProps) {
  const { mutate } = useEditColumn(boardId);

  function buildNewColumn(newTitle: string) {
    return {
      column: {
        title: newTitle,
      },
      columnId: column.id,
    };
  }
  return (
    <div className={styles.columnElement}>
      <EditableTitle
        title={column.title}
        onSubmit={(title) => mutate(buildNewColumn(title))}
      />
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
