import ColumnElement from "./ColumnElement";
import type { Column } from "./types";
import styles from "./ColumnList.module.css";

export interface ColumnListProps {
  columns: Column[];
  boardId: string;
}

function ColumnList({ columns, boardId }: ColumnListProps) {
  return (
    <div className={styles.columnList}>
      {columns.map((c) => (
        <ColumnElement column={c} key={c.id} boardId={boardId} />
      ))}
    </div>
  );
}

export default ColumnList;
