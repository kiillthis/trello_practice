import type { Board } from "./types";
import useEditBoard from "../hooks/useEditBoard";
import { useState } from "react";
import TitleForm from "../ui/TitleForm";
import { NavLink } from "react-router";
import styles from "./BoardTabs.module.css";

export interface BoardTabProps {
  board: Board;
}

function BoardTab({ board }: BoardTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const { mutate } = useEditBoard();

  function buildNewBoard(newTitle: string) {
    return {
      board: {
        title: newTitle,
      },
      boardId: board.id,
    };
  }

  if (isEditing) {
    return (
      <TitleForm
        initialValue={board.title}
        onSubmit={(title) => mutate(buildNewBoard(title))}
        onClose={() => setIsEditing(false)}
      />
    );
  }
  return (
    <NavLink
      to={`/boards/${board.id}`}
      className={({ isActive }) =>
        isActive ? styles.activeTabBoard : styles.inactiveTabBoard
      }
      onDoubleClick={() => setIsEditing(true)}
    >
      {board.title}
    </NavLink>
  );
}

export default BoardTab;
