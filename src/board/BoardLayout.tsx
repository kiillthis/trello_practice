import useBoards from "../hooks/useBoards";
import ErrorMessage from "../ui/ErrorMessage";
import Spinner from "../ui/Spinner";
import BoardPage from "./BoardPage";
import BoardTabs from "./BoardTabs";
import EmptyState from "../ui/EmptyState";
import { Navigate, useParams } from "react-router";

function BoardLayout() {
  const { isLoading, data: boards, error } = useBoards();
  const { boardId } = useParams();

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage />;
  if (!boards || boards.length === 0) return <EmptyState />;

  if (!boardId) {
    return <Navigate to={`/boards/${boards[0].id}`} replace={true} />;
  }

  return (
    <>
      <BoardTabs boards={boards} />
      <BoardPage />
    </>
  );
}

export default BoardLayout;
