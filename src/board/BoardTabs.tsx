import BoardTab from "./BoardTab";
import type { Board } from "./types";
import styles from "./BoardTabs.module.css";
import AddBoard from "./AddBoard";

export interface BoardTabsProps {
  boards: Board[];
}

function BoardTabs({ boards }: BoardTabsProps) {
  const firstBoardId = boards[0].id;
  return (
    <div className={styles.boardTabs}>
      {boards.map((b) => (
        <BoardTab board={b} key={b.id} forwardAfterDelete={firstBoardId} />
      ))}
      <AddBoard />
    </div>
  );
}

export default BoardTabs;
