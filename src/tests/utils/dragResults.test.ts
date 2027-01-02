import {
  getCardDropResult,
  getColumnDropPosition,
} from "../../utils/dragResults";
import { fakeColumn } from "../../stories/mockData";
import type { Column } from "../../column/types";

function moveCard(
  columns: Column[],
  cardId: string,
  toColumnId: string,
  toIndex: number,
): Column[] {
  const card = columns
    .flatMap((column) => column.cards)
    .find((c) => c.id === cardId)!;

  return columns.map((column) => {
    const cards = column.cards.filter((c) => c.id !== cardId);
    if (column.id === toColumnId) cards.splice(toIndex, 0, card);
    return { ...column, cards };
  });
}

describe("getCardDropResult", () => {
  const columns = [fakeColumn(0, 3), fakeColumn(1, 2), fakeColumn(2, 0)];

  test("moving a card down inside its column", () => {
    const final = moveCard(columns, "column-0-card-1", "column-0", 2);

    expect(getCardDropResult(columns, final, "column-0-card-1")).toEqual({
      columnId: "column-0",
      position: 4,
    });
  });

  test("moving a card between two cards of another column", () => {
    const final = moveCard(columns, "column-0-card-3", "column-1", 1);

    expect(getCardDropResult(columns, final, "column-0-card-3")).toEqual({
      columnId: "column-1",
      position: 1.5,
    });
  });

  test("moving a card into an empty column", () => {
    const final = moveCard(columns, "column-0-card-2", "column-2", 0);

    expect(getCardDropResult(columns, final, "column-0-card-2")).toEqual({
      columnId: "column-2",
      position: 2,
    });
  });

  test("dropping a card on the same place returns null", () => {
    expect(getCardDropResult(columns, columns, "column-0-card-2")).toBeNull();
  });

  test("unknown card returns null", () => {
    expect(getCardDropResult(columns, columns, "missing")).toBeNull();
  });
});

describe("getColumnDropPosition", () => {
  test("column moved to the first place", () => {
    const next = [fakeColumn(2), fakeColumn(0), fakeColumn(1)];

    expect(getColumnDropPosition(next, "column-2")).toBe(-1);
  });

  test("column moved between two columns", () => {
    const next = [fakeColumn(0), fakeColumn(2), fakeColumn(1)];

    expect(getColumnDropPosition(next, "column-2")).toBe(0.5);
  });

  test("unknown column returns null", () => {
    expect(getColumnDropPosition([fakeColumn(0)], "missing")).toBeNull();
  });
});
