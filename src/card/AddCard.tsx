import { useRef, useState } from "react";
import styles from "./AddCard.module.css";
import useNewCardCreation from "../hooks/useNewCardCreation";
import type { NewCard } from "../api/cards";

interface NewCardPositioning {
  columnId: string;
  lastPosition: number;
  boardId: string;
}

function AddCard({ columnId, lastPosition, boardId }: NewCardPositioning) {
  const [isChosen, setIsChosen] = useState(false);
  const { mutate } = useNewCardCreation(boardId);
  const title = useRef<HTMLInputElement>(null);

  function addCard() {
    if (!title || !title.current) {
      return;
    }
    const toAddCard: NewCard = {
      card: {
        title: title?.current.value,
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
          <input ref={title} />
          <button>+</button>
        </>
      ) : (
        "Add card"
      )}
    </form>
  );
}

export default AddCard;
