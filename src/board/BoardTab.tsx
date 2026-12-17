import type { Board } from "./types";
import useEditBoard from "../hooks/useEditBoard";
import { useState } from "react";
import TitleForm from "../ui/TitleForm";
import { NavLink, useMatch, useNavigate } from "react-router";
import styles from "./BoardTabs.module.css";
import AdditionalMenu from "../ui/AdditionalMenu";
import useDeleteBoard from "../hooks/useDeleteBoard";
import { useQueryClient } from "@tanstack/react-query";

export interface BoardTabProps {
  board: Board;
}

function BoardTab({ board }: BoardTabProps) {
  const isActive = useMatch(`/boards/${board.id}`) !== null;
  const [isEditing, setIsEditing] = useState(false);
  const client = useQueryClient();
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
        text={"Are you sure you to remove the board with its content?"}
        onSubmit={() => {
          deleteBoard(board.id, {
            onSuccess: () => {
              if (isActive) {
                navigate("/boards");
              }
            },
          });
        }}
      />
    </div>
  );
}

export default BoardTab;
