import { describe, expect, test } from "vitest";
import calculateNewCardPosition, {
  calculateNewCardDBPosition,
} from "../utils/calculatePosition";
import type { Card } from "../card/types";

describe("calculatePosition", () => {
  const cardsEmpty: number[] = [];
  const cardsOneElement: number[] = [20];
  const unsortedFewCards: number[] = [20, 30, 25];

  test("Position for a new card to empty list", () => {
    expect(calculateNewCardPosition(cardsEmpty)).toBe(0);
  });

  test("Position for a new card to list with one card", () => {
    expect(calculateNewCardPosition(cardsOneElement)).toBe(21);
  });

  test("Position for a new card to list with unsorted cards", () => {
    expect(calculateNewCardPosition(unsortedFewCards)).toBe(31);
  });
});

describe("calculateCardPosition", () => {
  const cards: Card[] = populateArray();

  test("Position for a moved card to the beginning", () => {
    expect(calculateNewCardDBPosition(cards, 0)).toBe(2);
  });

  test("Position for a moved card to the end", () => {
    expect(calculateNewCardDBPosition(cards, cards.length - 1)).toBe(6);
  });

  test("Position for a moved card to the middle", () => {
    expect(calculateNewCardDBPosition(cards, 3)).toBe(5);
  });

  test("Position for a moved card to emtpy column", () => {
    expect(calculateNewCardDBPosition([cards[0]], 0)).toBe(cards[0].position);
  });
});

function populateArray() {
  const cards: Card[] = [];

  for (let index = 2; index < 7; index++) {
    cards.push({
      id: "id",
      title: "title",
      created_at: "date",
      updated_at: "date",
      column_id: "column_od",
      description: null,
      due_date: null,
      position: index,
    });
  }

  return cards;
}
