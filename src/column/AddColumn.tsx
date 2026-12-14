import { useRef, useState } from "react";
import styles from "./AddColumn.module.css";
import type { NewColumn } from "../api/columns";
import useNewColumnCreation from "../hooks/useNewColumnCreation";
import AddComponent from "../ui/AddComponent";

interface AddColumnProps {
  newPosition: number;
  boardId: string;
}

function AddColumn({ newPosition, boardId }: AddColumnProps) {
  const { mutate } = useNewColumnCreation(boardId);

  function buildNewColumn(input: string) {
    return {
      column: {
        title: input,
        position: newPosition,
      },
      boardId,
    };
  }

  return (
    <AddComponent
      className={styles.addColumn}
      saveEntityText={"Save column"}
      addEntityText={"Add column"}
      onSubmit={(title) => mutate(buildNewColumn(title))}
    />
  );
}

export default AddColumn;
