import CardList from "../card/CardList";
import type { Column } from "./types";
import styles from "./ColumnElement.module.css";
import EditableTitle from "../ui/EditableTitle";
import AddCard from "../card/AddCard";

export interface ColumnProps {
  column: Column;
  boardId: string;
}

function ColumnElement({ column, boardId }: ColumnProps) {
  return (
    <div className={styles.columnElement}>
      <EditableTitle title={column.title} />
      <CardList cardList={column.cards} />
      <AddCard
        columnId={column.id}
        lastPosition={
          column.cards.length !== 0
            ? column.cards[column.cards.length - 1].position
            : 0
        }
        boardId={boardId}
      />
    </div>
  );
}

export default ColumnElement;
