import BoardTab from "./BoardTab";
import type { BoardTabsProps } from "./types";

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
