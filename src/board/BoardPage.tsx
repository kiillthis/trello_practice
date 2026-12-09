import { useParams } from "react-router";

function BoardPage() {
  const params = useParams();
  return <div>{params.boardId}</div>;
}

export default BoardPage;
