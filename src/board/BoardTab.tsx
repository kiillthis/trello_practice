import type { BoardTabProps } from "./types";

function BoardTab({ board }: BoardTabProps) {
  return <div>{board.title}</div>;
}

export default BoardTab;
