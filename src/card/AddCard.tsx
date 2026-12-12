import { useRef, useState } from "react";
import styles from "./AddCard.module.css";
import useNewCardCreations from "../hooks/useNewCardCreation";
import type { NewCard } from "../api/cards";

function AddCard({
  columnId,
  lastPosition,
  boardId,
}: {
  columnId: string;
  lastPosition: number;
  boardId: string;
}) {
  const [isChosen, setIsChosen] = useState(false);
  const [mutate] = useNewCardCreations(boardId);
  const title = useRef(null);

  function addCard(title, columnId) {
    const toAddCard: NewCard = {
      card: {
        title: title.current.value,
        position: lastPosition + 1,
      },

      columnId,
    };

    mutate(toAddCard);
  }

  return (
    <div onClick={() => setIsChosen(true)} className={styles.addCard}>
      {isChosen ? (
        <>
          <input name="Enter card name" ref={title} />
          <button onClick={() => addCard(title, columnId)}>+</button>
        </>
      ) : (
        "Add card"
      )}
    </div>
  );
}

export default AddCard;
