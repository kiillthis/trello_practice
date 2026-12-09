import type { Board } from "./types";

function BoardTab({ board }: BoardTabProps) {
  return <div>{board.title}</div>;
}

export default BoardTab;

export interface BoardTabProps {
  board: Board;
}
