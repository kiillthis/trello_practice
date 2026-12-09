import type { Board } from "./types";

export interface BoardTabProps {
  board: Board;
}

function BoardTab({ board }: BoardTabProps) {
  return (
    <>
      <div>{board.title}</div>
    </>
  );
}

export default BoardTab;
