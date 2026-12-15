import CardList from "../card/CardList";
import type { Column } from "./types";
import styles from "./ColumnElement.module.css";
import EditableTitle from "../ui/EditableTitle";
import AddCard from "../card/AddCard";
import calculateNewCardPosition from "../utils/calculatePosition";

export interface ColumnProps {
  column: Column;
  boardId: string;
}

function ColumnElement({ column, boardId }: ColumnProps) {
  return (
    <div className={styles.columnElement}>
      <EditableTitle
        title={column.title}
        onSubmit={() => console.log("temp")}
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
