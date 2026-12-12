import { useRef, useState } from "react";
import styles from "./AddCard.module.css";
import useNewCardCreation from "../hooks/useNewCardCreation";
import type { NewCard } from "../api/cards";

interface NewCardProps {
  columnId: string;
  lastPosition: number;
  boardId: string;
}

function AddCard({ columnId, lastPosition, boardId }: NewCardProps) {
  const [isChosen, setIsChosen] = useState(false);
  const { mutate } = useNewCardCreation(boardId);
  const titleRef = useRef<HTMLInputElement>(null);

  function addCard() {
    if (!titleRef || !titleRef.current) {
      return;
    }
    const toAddCard: NewCard = {
      card: {
        title: titleRef?.current.value,
        position: lastPosition + 1,
      },

      columnId,
    };

    mutate(toAddCard);
  }

  return (
    <form
      onClick={() => setIsChosen(true)}
      onSubmit={(e) => {
        e.preventDefault();
        addCard();
      }}
      className={styles.addCard}
    >
      {isChosen ? (
        <>
          <input ref={titleRef} />
          <button>+</button>
        </>
      ) : (
        "Add card"
      )}
    </form>
  );
}

export default AddCard;
