import { useRef, useState } from "react";
import styles from "./AddColumn.module.css";
import type { NewColumn } from "../api/columns";
import useNewColumnCreation from "../hooks/useNewColumnCreation";
import AddComponent from "../layout/AddComponent";

interface AddColumnProps {
  newPosition: number;
  boardId: string;
}

function AddColumn({ newPosition, boardId }: AddColumnProps) {
  const { mutate } = useNewColumnCreation(boardId);

  function createColumn(input: string) {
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
      customizer={{
        styleName: styles.addColumn,
        saveEntityText: "Save column",
        addEntityText: "Add column",
      }}
      onSubmit={(title) => mutate(createColumn(title))}
    />
  );
}

export default AddColumn;
