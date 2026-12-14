import type { Card } from "../card/types";

export default function calculateNewCardPosition(cards: Card[]): number {
  return cards.length !== 0 ? cards[cards.length - 1].position + 1 : 0;
}
