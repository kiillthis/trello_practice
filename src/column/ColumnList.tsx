import ColumnElement from "./ColumnElement";
import type { Column } from "./types";
import styles from "./ColumnList.module.css";

export interface ColumnListProps {
  columns: Column[];
}

function ColumnList({ columns }: ColumnListProps) {
  return (
    <div className={styles.columnList}>
      {columns.map((c) => (
        <>
          <ColumnElement column={c} key={c.id} />
          <ColumnElement column={c} key={c.id} />
          <ColumnElement column={c} key={c.id} />
        </>
      ))}
    </div>
  );
}

export default ColumnList;
