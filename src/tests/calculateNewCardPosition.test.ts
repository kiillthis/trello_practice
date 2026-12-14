import { describe, expect, test } from "vitest";
import calculateNewCardPosition from "../utils/calculateNewCardPosition";

describe("calculateNewCardPosition", () => {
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
