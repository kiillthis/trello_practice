import type { Board } from "./types";

export interface BoardTabProps {
  board: Board;
}

function BoardTab({ board }: BoardTabProps) {
  return <h3>{board.title}</h3>;
}

export default BoardTab;
