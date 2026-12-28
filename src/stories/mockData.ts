import type { Board } from "../board/types";
import type { Card } from "../card/types";
import type { Column } from "../column/types";

const CREATED_AT = "2026-12-01T10:00:00Z";

export const fakeCard: Card = {
  id: "card-1",
  title: "to learn react",
  description: null,
  due_date: null,
  position: 1,
  created_at: CREATED_AT,
  updated_at: CREATED_AT,
  column_id: "column-1",
};

export function fakeCards(count: number, columnId = "column-1"): Card[] {
  return Array.from({ length: count }, (_, i) => ({
    ...fakeCard,
    id: `${columnId}-card-${i + 1}`,
    title: `Card ${i + 1}`,
    position: i + 1,
    column_id: columnId,
  }));
}

export function fakeColumn(index: number, cardCount = 0): Column {
  const id = `column-${index}`;
  return {
    id,
    title: `Column ${index}`,
    position: index,
    created_at: CREATED_AT,
    updated_at: CREATED_AT,
    cards: fakeCards(cardCount, id),
  };
}

export function fakeColumns(count: number, cardsPerColumn = 2): Column[] {
  return Array.from({ length: count }, (_, i) =>
    fakeColumn(i + 1, cardsPerColumn),
  );
}

export function fakeBoards(boardCount: number): Board[] {
  const boards: Board[] = new Array();
  for (let i = 0; i < boardCount; i++) {
    boards.push({
      id: "board-" + i,
      title: "board-" + i,
      created_at: CREATED_AT,
      updated_at: CREATED_AT,
    });
  }
  return boards;
}
