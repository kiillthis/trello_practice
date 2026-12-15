import type { Card } from "./types";
import styles from "./CardElement.module.css";
import { useState } from "react";
import useEditCard from "../hooks/useEditCard";
import type { EditCard } from "../api/cards";

export interface CardProps {
  card: Card;
  boardId: string;
}

function CardElement({ card, boardId }: CardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(card.title);
  const { mutate } = useEditCard(boardId);

  function saveChanges(e) {
    e.preventDefault();
    const newText = newName?.trim();
    if (!newText) {
      setNewName(card.title);
      setIsEditing(false);
      return;
    }

    const body: EditCard = {
      card: { id: card.id, title: newText },
      boardId: boardId,
    };

    mutate(body);
    setIsEditing(false);
  }

  return (
    <>
      {isEditing ? (
        <form
          onBlur={(e) => {
            e.preventDefault();
            setNewName(card.title);
            setIsEditing(false);
          }}
          onSubmit={(e) => saveChanges(e)}
        >
          <li>
            <input
              autoFocus
              value={newName}
              onChange={(e) => {
                setNewName(e.target.value);
              }}
            />
            <button onMouseDown={(e) => e.preventDefault()}>Save</button>
          </li>
        </form>
      ) : (
        <li className={styles.card} onClick={() => setIsEditing(true)}>
          {card.title}
        </li>
      )}
    </>
  );
}

export default CardElement;
