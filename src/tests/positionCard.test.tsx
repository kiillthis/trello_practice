import { describe, expect, test } from "vitest";
import calculateNewCardPosition from "../utils/getNewPosition";
import type { Card } from "../card/types";

describe("Column tests", () => {
  const card: Card = {
    id: "12312323",
    title: "A new card",
    description: null,
    due_date: null,
    position: 20,
    created_at: "date",
    updated_at: "date",
  };
  const card2 = structuredClone(card);
  card2.position = 25;
  const card3 = structuredClone(card);
  card3.position = 30;
  const cardsEmpty: Card[] = [];
  const cardsOneElement: Card[] = [card];
  const cardsFewElements: Card[] = [card, card2, card3];

  test("Position for a new card to empty list", () => {
    expect(calculateNewCardPosition(cardsEmpty)).toBe(0);
  });

  test("Position for a new card to list with one element", () => {
    expect(calculateNewCardPosition(cardsOneElement)).toBe(21);
  });

  test("Position for a new card to list with few elements", () => {
    expect(calculateNewCardPosition(cardsFewElements)).toBe(31);
  });
});
