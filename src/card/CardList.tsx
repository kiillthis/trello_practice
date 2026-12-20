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
      {cardList.map((c, index) => (
        <CardElement card={c} boardId={boardId} key={c.id} index={index} />
      ))}
    </ul>
  );
}

export default CardList;
