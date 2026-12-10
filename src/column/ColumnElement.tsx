import CardList from "../card/CardList";
import type { Column } from "./types";
import styles from "./ColumnElement.module.css";

export interface ColumnProps {
  column: Column;
}

function ColumnElement({ column }: ColumnProps) {
  return (
    <div className={styles.columnElement}>
      <h3>{column.title}</h3>
      <CardList cardList={column.cards} />
    </div>
  );
}

export default ColumnElement;
