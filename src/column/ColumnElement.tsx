import Card from "../card/Card";
import type { Column } from "./types";

export interface ColumnProps {
  column: Column;
}

function Column({ column }: ColumnProps) {
  return (
    <ul>
      <li>{column.title}</li>
      {column.cards.map((c) => (
        <Card card={c} key={c.id} />
      ))}
    </ul>
  );
}

export default Column;
