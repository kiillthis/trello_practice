import ColumnElement from "./ColumnElement";
import type { Column } from "./types";
import styles from "./ColumnList.module.css";
import AddColumn from "./AddColumn";
import calculateNewCardPosition from "../utils/calculatePosition";
export interface ColumnListProps {
  columns: Column[];
  boardId: string;
}

function ColumnList({ columns, boardId }: ColumnListProps) {
  return (
    <div className={styles.columnList}>
      {columns.map((c, index) => (
        <ColumnElement column={c} key={c.id} boardId={boardId} index={index} />
      ))}
      <AddColumn
        boardId={boardId}
        newPosition={calculateNewCardPosition(columns.map((e) => e.position))}
      />
    </div>
  );
}

export default ColumnList;
