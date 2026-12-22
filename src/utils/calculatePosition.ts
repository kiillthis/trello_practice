import type { Card } from "../card/types";

export default function calculatePosition(elements: number[]) {
  return elements.length !== 0
    ? elements.reduce((previousValue, currentValue) =>
        currentValue > previousValue ? currentValue : previousValue,
      ) + 1
    : 0;
}

export function calculateNewCardDBPosition(
  cards: Card[],
  index: number,
): number {
  // in the start

  if (cards.length === 1) {
    return cards[0].position;
  } else if (index === 0) {
    return cards[1].position - 1;
  } else if (cards.length - 1 === index) {
    return cards[cards.length - 2].position + 1;
  } else {
    return (cards[index - 1].position + cards[index + 1].position) / 2;
  }
}
