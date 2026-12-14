import { useRef, useState } from "react";
import styles from "./AddBoard.module.css";
import useNewBoardCreation from "../hooks/useNewBoardCreation";

function AddBoard() {
  const [isAdding, setIsAdding] = useState(false);
  const title = useRef<HTMLInputElement>(null);
  const { mutate } = useNewBoardCreation();

  function addBoard() {
    const input = title?.current?.value.trim();

    if (!input) {
      return;
    }

    mutate(input);
  }

  function close() {
    if (title?.current?.value) {
      title.current.value = "";
    }
    setIsAdding(false);
  }

  return (
    <form
      className={styles.addNewBoard}
      onSubmit={(e) => {
        e.preventDefault();
        addBoard();
        close();
      }}
      onBlur={() => {
        close();
        setIsAdding(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
        }
      }}
    >
      {isAdding ? (
        <>
          <input autoFocus ref={title} />
          <button onMouseDown={(e) => e.preventDefault()}>Save board</button>
        </>
      ) : (
        <button type="button" onClick={() => setIsAdding(true)}>
          Add a board
        </button>
      )}
    </form>
  );
}

export default AddBoard;
