import { NavLink } from "react-router";
import BoardTab from "./BoardTab";
import type { Board } from "./types";
import styles from "./BoardTabs.module.css";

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
    </div>
  );
}

export default BoardTabs;
