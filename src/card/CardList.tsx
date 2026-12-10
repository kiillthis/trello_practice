import CardElement from "./CardElement";
import type { Card } from "./types";

export interface CardListProps {
  cardList: Card[];
}

function CardList({ cardList }: CardListProps) {
  return (
    <ul>
      {cardList.map((c) => (
        <CardElement card={c} key={c.id} />
      ))}
    </ul>
  );
}

export default CardList;
