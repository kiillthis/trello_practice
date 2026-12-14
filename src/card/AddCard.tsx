import { useRef, useState } from "react";
import styles from "./AddCard.module.css";
import useNewCardCreation from "../hooks/useNewCardCreation";
import type { NewCard } from "../api/cards";

interface AddCardProps {
  columnId: string;
  lastPosition: number;
  boardId: string;
}

function AddCard({ columnId, lastPosition, boardId }: AddCardProps) {
  const [isChosen, setIsChosen] = useState(false);
  const { mutate } = useNewCardCreation(boardId);
  const titleRef = useRef<HTMLInputElement>(null);

  function addCard() {
    const inputText = titleRef?.current?.value.trim();

    if (!inputText) {
      return;
    }
    const toAddCard: NewCard = {
      card: {
        title: inputText,
        position: lastPosition + 1,
      },

      columnId,
    };

    mutate(toAddCard);
  }

  function close() {
    if (titleRef?.current?.value) {
      titleRef.current.value = "";
    }
    setIsChosen(false);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        addCard();
        close();
      }}
      className={styles.addCard}
      onBlur={() => {
        setIsChosen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
        }
      }}
    >
      {isChosen ? (
        <>
          <input autoFocus ref={titleRef} />
          <button
            aria-label="Save the card "
            onMouseDown={(e) => e.preventDefault()}
          >
            +
          </button>
        </>
      ) : (
        <button
          type="button"
          aria-label="Add a card"
          onClick={() => setIsChosen(true)}
        >
          Add card
        </button>
      )}
    </form>
  );
}

export default AddCard;
