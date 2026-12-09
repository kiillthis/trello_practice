import BoardTab from "./BoardTab";
import type { Board } from "./types";

export interface BoardTabsProps {
  boards: Board[];
}

function BoardTabs({ boards }: BoardTabsProps) {
  return (
    <div>
      {boards.map((b) => (
        <BoardTab board={b} key={b.id} />
      ))}
    </div>
  );
}

export default BoardTabs;
