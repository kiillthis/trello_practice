//import type { Board } from "./types";

import useBoards from "../hooks/useBoards";
import ErrorMessage from "../ui/ErrorMessage";
import Spinner from "../ui/Spinner";
import BoardPage from "./BoardPage";
import BoardTabs from "./BoardTabs";

function BoardLayout() {
  const { isLoading, data: boards, error } = useBoards();

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage />;

  return (
    <>
      <BoardTabs boards={boards} />
      <BoardPage />
    </>
  );
}

export default BoardLayout;
