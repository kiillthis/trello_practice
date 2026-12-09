import type { Card } from "./types";

export interface CardProps {
  card: Card;
}

function Card({ card }: CardProps) {
  return <div>{card.title}</div>;
}

export default Card;
