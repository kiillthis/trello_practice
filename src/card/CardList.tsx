import CardElement from "./CardElement";
import type { Card } from "./types";

export interface CardListProps {
  cardList: Card[];
}

function CardList({ cardList }: CardListProps) {
  return (
    <div>
      {cardList.map((c) => (
        <CardElement card={c} key={c.id} />
      ))}
    </div>
  );
}

export default CardList;
