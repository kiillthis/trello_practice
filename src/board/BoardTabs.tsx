import BoardTab from "./BoardTab";
import type { Board } from "./types";
import styles from "./BoardTabs.module.css";
import AddBoard from "./AddBoard";

export interface BoardTabsProps {
  boards: Board[];
}

function BoardTabs({ boards }: BoardTabsProps) {
  return (
    <div className={styles.boardTabs}>
      {boards.map((b) => (
        <BoardTab board={b} key={b.id} />
      ))}
      <AddBoard />
    </div>
  );
}

export default BoardTabs;
