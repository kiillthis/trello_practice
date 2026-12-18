import type { Card } from "./types";
import styles from "./CardElement.module.css";
import { useEditCard } from "../hooks/cardHooks";
import EditableTitle from "../ui/EditableTitle";
import AdditionalMenu from "../ui/AdditionalMenu";
import { useDeleteCard } from "../hooks/cardHooks";

export interface CardProps {
  card: Card;
  boardId: string;
}

function CardElement({ card, boardId }: CardProps) {
  const { mutate } = useEditCard(boardId);
  const { mutate: deleteCard } = useDeleteCard(boardId);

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
      <AdditionalMenu
        ariaLabel={"Delete card"}
        text={"Are you sure you want to remove the card?"}
        onSubmit={() => deleteCard(card.id)}
      />
    </li>
  );
}

export default CardElement;
