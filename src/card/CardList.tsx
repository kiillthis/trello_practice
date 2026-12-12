import CardElement from "./CardElement";
import type { Card } from "./types";
import styles from "./CardList.module.css";

export interface CardListProps {
  cardList: Card[];
}

function CardList({ cardList }: CardListProps) {
  return (
    <ul className={styles.cardList}>
      {cardList.map((c) => (
        <>
          <CardElement card={c} key={c.id} />
          <CardElement card={c} key={c.id} />
          <CardElement card={c} key={c.id} />
          <CardElement card={c} key={c.id} />
        </>
      ))}
    </ul>
  );
}

export default CardList;
