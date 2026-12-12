import CardList from "../card/CardList";
import type { Column } from "./types";
import styles from "./ColumnElement.module.css";
import EditableTitle from "../ui/EditableTitle";
import AddCard from "../card/AddCard";

export interface ColumnProps {
  column: Column;
}

function ColumnElement({ column }: ColumnProps) {
  return (
    <div className={styles.columnElement}>
      <EditableTitle title={column.title} />
      <CardList cardList={column.cards} />
      <AddCard />
    </div>
  );
}

export default ColumnElement;
