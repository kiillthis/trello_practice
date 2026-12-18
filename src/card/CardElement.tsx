import type { Card } from "./types";
import styles from "./CardElement.module.css";
import { useEditCard } from "../hooks/cardHooks";
import AdditionalMenu from "../ui/AdditionalMenu";
import { useDeleteCard } from "../hooks/cardHooks";
import { useState } from "react";
import CardModal from "./CardModal";
import type { EditCard } from "../api/cards";

export interface CardProps {
  card: Card;
  boardId: string;
}

function CardElement({ card, boardId }: CardProps) {
  const { mutate } = useEditCard(boardId);
  const { mutate: deleteCard } = useDeleteCard(boardId);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <li className={styles.card}>
        <button
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsOpen(true);
            }
          }}
        >
          {card.title}
        </button>
        <AdditionalMenu
          ariaLabel={"Delete card"}
          text={"Are you sure you want to remove the card?"}
          onSubmit={() => deleteCard(card.id)}
        />
        {/* <EditableTitle
          title={card.title}
          onSubmit={(title) => mutate(buildNewCard(title))}
        /> */}
      </li>
      {isOpen && (
        <CardModal
          onClose={() => setIsOpen(false)}
          card={card}
          onSubmit={(newCard: EditCard) => mutate(newCard)}
        />
      )}
    </>
  );
}

export default CardElement;
