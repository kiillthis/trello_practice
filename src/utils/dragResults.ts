import type { Column } from "../column/types";
import { calculateNewDBPosition } from "./calculatePosition";

export interface CardDropResult {
  columnId: string;
  position: number;
}

export function getCardDropResult(
  originalColumns: Column[],
  finalColumns: Column[],
  cardId: string,
): CardDropResult | null {
  const targetColumn = finalColumns.find((column) =>
    column.cards.some((card) => card.id === cardId),
  );
  const originalColumn = originalColumns.find((column) =>
    column.cards.some((card) => card.id === cardId),
  );
  if (!targetColumn || !originalColumn) return null;

  const cardIndex = targetColumn.cards.findIndex((card) => card.id === cardId);
  const originalIndex = originalColumn.cards.findIndex(
    (card) => card.id === cardId,
  );
  if (targetColumn.id === originalColumn.id && cardIndex === originalIndex) {
    return null;
  }

  const position = calculateNewDBPosition(
    targetColumn.cards.map((card) => card.position),
    cardIndex,
  );
  return { columnId: targetColumn.id, position };
}

export function getColumnDropPosition(
  nextColumns: Column[],
  columnId: string,
): number | null {
  const columnIndex = nextColumns.findIndex((column) => column.id === columnId);
  if (columnIndex === -1) return null;

  return calculateNewDBPosition(
    nextColumns.map((column) => column.position),
    columnIndex,
  );
}
