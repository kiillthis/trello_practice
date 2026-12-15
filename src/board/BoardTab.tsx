import EditableTitle from "../ui/EditableTitle";
import type { Board } from "./types";
import useEditBoard from "../hooks/useEditBoard";

export interface BoardTabProps {
  board: Board;
}

export interface EditBoard {
  board: Pick<Board, "title">;
  boardId: string;
}

function BoardTab({ board }: BoardTabProps) {
  const { mutate } = useEditBoard();

  function buildNewBoard(newTitle: string) {
    return {
      board: {
        title: newTitle,
      },
      boardId: board.id,
    };
  }
  return (
    <EditableTitle
      title={board.title}
      onSubmit={(title) => mutate(buildNewBoard(title))}
    />
  );
}

export default BoardTab;
