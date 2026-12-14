import { useRef, useState } from "react";
import styles from "./AddColumn.module.css";
import type { NewColumn } from "../api/columns";
import useNewColumnCreation from "../hooks/useNewColumnCreation";

interface AddNewColumnProps {
  newPosition: number;
  boardId: string;
}

function AddColumn({ newPosition, boardId }: AddNewColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const { mutate } = useNewColumnCreation(boardId);

  function addColumn() {
    const inputText = titleRef?.current?.value.trim();

    if (!inputText) {
      return;
    }

    const newColumn: NewColumn = {
      column: {
        title: inputText,
        position: newPosition,
      },
      boardId,
    };
    mutate(newColumn);
  }

  function close() {
    if (titleRef?.current?.value) {
      titleRef.current.value = "";
    }
    setIsAdding(false);
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        addColumn();
        close();
      }}
      className={styles.addNewColumn}
      onClick={() => setIsAdding(true)}
      onBlur={(e) => {
        e.preventDefault();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
        }
      }}
    >
      {isAdding ? (
        <>
          <input autoFocus ref={titleRef}></input>
          <button type="submit" onMouseDown={(e) => e.preventDefault()}>
            Add column
          </button>
        </>
      ) : (
        <button type="button">Create a new column</button>
      )}
    </form>
  );
}

export default AddColumn;
