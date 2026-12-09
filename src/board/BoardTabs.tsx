import { Navigate, NavLink, useParams } from "react-router";
import BoardTab from "./BoardTab";
import type { Board } from "./types";

export interface BoardTabsProps {
  boards: Board[];
}

function BoardTabs({ boards }: BoardTabsProps) {
  return (
    <>
      {boards.map((b) => (
        <NavLink to={"/boards/" + b.id} key={b.id}>
          <BoardTab board={b} />
        </NavLink>
      ))}
    </>
  );
}

export default BoardTabs;
