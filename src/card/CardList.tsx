import CardElement from "./CardElement";
import type { Card } from "./types";
import styles from "./CardList.module.css";

export interface CardListProps {
  cardList: Card[];
  boardId: string;
}

function CardList({ cardList, boardId }: CardListProps) {
  return (
    <ul className={styles.cardList}>
      {cardList.map((c) => (
        <CardElement card={c} boardId={boardId} key={c.id} />
      ))}
    </ul>
  );
}

export default CardList;
