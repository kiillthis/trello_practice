import type { Card } from "../card/types";

export default function calculateNewCardPosition(cards: Card[]): number {
  return cards.length !== 0
    ? cards.reduce((previousValue, currentValue) =>
        currentValue.position > previousValue.position
          ? currentValue
          : previousValue,
      ).position + 1
    : 0;
}
