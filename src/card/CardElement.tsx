import type { Card } from "./types";

export interface CardProps {
  card: Card;
}

function CardElement({ card }: CardProps) {
  return <li>{card.title}</li>;
}

export default CardElement;
