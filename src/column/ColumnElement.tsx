import CardElement from "../card/CardElement";
import type { Column } from "./types";

export interface ColumnProps {
  column: Column;
}

function ColumnElement({ column }: ColumnProps) {
  return (
    <ul>
      <li>{column.title}</li>
      {column.cards.map((c) => (
        <CardElement card={c} key={c.id} />
      ))}
    </ul>
  );
}

export default ColumnElement;
