import { describe, expect, test } from "vitest";
import calculateNewCardPosition, {
  calculateNewDBPosition,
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
  const positions: number[] = populateArray();

  test("Position for a moved card or column to the beginning", () => {
    expect(calculateNewDBPosition(positions, 0)).toBe(2);
  });

  test("Position for a moved card or column to the end", () => {
    expect(calculateNewDBPosition(positions, positions.length - 1)).toBe(6);
  });

  test("Position for a moved card or column to the middle", () => {
    expect(calculateNewDBPosition(positions, 3)).toBe(5);
  });

  test("Position for a moved card to empty column", () => {
    expect(calculateNewDBPosition([positions[0]], 0)).toBe(positions[0]);
  });
});

function populateArray() {
  const cards: number[] = [];

  for (let index = 2; index < 7; index++) {
    cards.push(index);
  }

  return cards;
}
