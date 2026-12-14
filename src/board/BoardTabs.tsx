import { NavLink } from "react-router";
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
        <NavLink
          to={`/boards/${b.id}`}
          key={b.id}
          className={({ isActive }) =>
            isActive ? styles.activeTabBoard : styles.inactiveTabBoard
          }
        >
          <BoardTab board={b} />
        </NavLink>
      ))}
      <AddBoard />
    </div>
  );
}

export default BoardTabs;
