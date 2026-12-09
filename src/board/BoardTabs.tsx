import { Navigate, NavLink, useParams } from "react-router";
import BoardTab from "./BoardTab";
import type { Board } from "./types";

export interface BoardTabsProps {
  boards: Board[];
}

function BoardTabs({ boards }: BoardTabsProps) {
  const params = useParams();
  return (
    <>
      {!params.boardId ? (
        <Navigate to={"/boards/" + boards[0].id} />
      ) : (
        boards.map((b) => (
          <NavLink to={"/boards/" + b.id} key={b.id}>
            <BoardTab board={b} key={b.id} />
          </NavLink>
        ))
      )}
    </>
  );
}

export default BoardTabs;
