import ColumnElement from "./ColumnElement";
import type { Column } from "./types";
import styles from "./ColumnList.module.css";
import AddColumn from "./AddColumn";
import calculateNewCardPosition from "../utils/calculatePosition";
import { DragDropProvider } from "@dnd-kit/react";
import { isSortable } from "@dnd-kit/react/sortable";
export interface ColumnListProps {
  columns: Column[];
  boardId: string;
}

function ColumnList({ columns, boardId }: ColumnListProps) {
  return (
    <DragDropProvider
      onDragEnd={(event) => {
        const { source } = event.operation;
        if (isSortable(source)) {
          const { initialIndex, index, initialGroup, group } = source;
          console.log(initialIndex, index, initialGroup, group);
          if (initialGroup === undefined) return;
          if (initialGroup === group) {
            // console.log(
            //   "Card that took pos from dragged one = ",
            //   columns[initialIndex].position,
            // );
            // console.log("Card that took new pos = ", columns[index].position);
          }
        }
      }}
    >
      <div className={styles.columnList}>
        {columns.map((c, index) => (
          <ColumnElement
            column={c}
            key={c.id}
            boardId={boardId}
            index={index}
          />
        ))}
        <AddColumn
          boardId={boardId}
          newPosition={calculateNewCardPosition(columns.map((e) => e.position))}
        />
      </div>
    </DragDropProvider>
  );
}

export default ColumnList;
