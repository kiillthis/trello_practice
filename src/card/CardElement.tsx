import type { Card } from "./types";

export interface CardProps {
  card: Card;
}

function CardElement({ card }: CardProps) {
  return <div>{card.title}</div>;
}

export default CardElement;
