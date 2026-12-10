import CardElement from "../card/CardElement";
import type { Column } from "./types";

export interface ColumnProps {
  column: Column;
}

function ColumnElement({ column }: ColumnProps) {
  return (
    <div>
      <h3>{column.title}</h3>
      <ul>
        {column.cards.map((c) => (
          <CardElement card={c} key={c.id} />
        ))}
      </ul>
    </div>
  );
}

export default ColumnElement;
