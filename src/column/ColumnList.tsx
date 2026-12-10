import ColumnElement from "./ColumnElement";
import type { Column } from "./types";

export interface ColumnListProps {
  columns: Column[];
}

function ColumnList({ columns }: ColumnListProps) {
  return (
    <>
      {columns.map((c) => (
        <ColumnElement column={c} key={c.id} />
      ))}
    </>
  );
}

export default ColumnList;
