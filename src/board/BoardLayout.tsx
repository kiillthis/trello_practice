import { useBoards } from "../hooks/boardHooks";
import ErrorMessage from "../ui/ErrorMessage";
import Spinner from "../ui/Spinner";
import BoardPage from "./BoardPage";
import BoardTabs from "./BoardTabs";
import EmptyState from "../ui/EmptyState";
import { Navigate, useParams } from "react-router";
import NotFound from "../layout/NotFound";
import styles from "./BoardLayout.module.css";

function BoardLayout() {
  const { isLoading, data: boards, error } = useBoards();
  const { boardId } = useParams();

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage />;
  if (!boards || boards.length === 0) return <EmptyState />;

  if (!boardId) {
    return <Navigate to={`/boards/${boards[0].id}`} replace={true} />;
  }

  const boardExists = boards.some((b) => b.id === boardId);

  return (
    <div className={styles.boardLayout}>
      <BoardTabs boards={boards} />
      {boardExists ? <BoardPage boardId={boardId} /> : <NotFound />}
    </div>
  );
}

export default BoardLayout;
