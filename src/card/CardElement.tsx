import type { Card } from "./types";
import styles from "./CardElement.module.css";

export interface CardProps {
  card: Card;
}

function CardElement({ card }: CardProps) {
  return <li className={styles.card}>{card.title}</li>;
}

export default CardElement;
