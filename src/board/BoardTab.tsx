import type { Board } from "./types";
import useEditBoard from "../hooks/useEditBoard";
import { useState } from "react";
import TitleForm from "../ui/TitleForm";
import { NavLink, useMatch } from "react-router";
import styles from "./BoardTabs.module.css";
import AdditionalMenu from "../ui/AdditionalMenu";
import useDeleteBoard from "../hooks/useDeleteBoard";
import { useNavigate } from "react-router";

export interface BoardTabProps {
  board: Board;
  forwardAfterDelete: string;
}

function BoardTab({ board, forwardAfterDelete }: BoardTabProps) {
  const isActive = useMatch(`/boards/${board.id}`) !== null;
  const [isEditing, setIsEditing] = useState(false);
  const { mutate } = useEditBoard();
  const { mutate: deleteBoard } = useDeleteBoard();
  const navigate = useNavigate();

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
    <div className={isActive ? styles.activeTabBoard : styles.inactiveTabBoard}>
      <NavLink
        to={`/boards/${board.id}`}
        onDoubleClick={() => setIsEditing(true)}
      >
        {board.title}
      </NavLink>
      <AdditionalMenu
        onSubmit={() => {
          deleteBoard(board.id);
          navigate(`/boards/${forwardAfterDelete}`);
        }}
      />
    </div>
  );
}

export default BoardTab;
