import ColumnElement from "./ColumnElement";
import type { Column } from "./types";

function ColumnList({ columns }: ColumnListProps) {
  console.log(columns);
  return (
    <>
      {columns.map((c) => (
        <ColumnElement column={c} key={c.id} />
      ))}
    </>
  );
}

export interface ColumnListProps {
  columns: Column[];
}

export default ColumnList;
