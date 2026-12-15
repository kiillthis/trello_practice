import type { Card } from "./types";
import styles from "./CardElement.module.css";
import useEditCard from "../hooks/useEditCard";
import EditableTitle from "../ui/EditableTitle";

export interface CardProps {
  card: Card;
  boardId: string;
}

function CardElement({ card, boardId }: CardProps) {
  const { mutate } = useEditCard(boardId);

  function buildNewCard(newTitle: string) {
    return {
      card: {
        title: newTitle,
      },
      cardId: card.id,
    };
  }

  return (
    <li className={styles.card}>
      <EditableTitle
        title={card.title}
        onSubmit={(title) => mutate(buildNewCard(title))}
      />
    </li>
  );
}

export default CardElement;
