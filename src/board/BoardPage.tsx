import { useParams } from "react-router";
import useColumns from "../hooks/useColumns";
import ColumnList from "../column/ColumnList";
import ErrorMessage from "../ui/ErrorMessage";
import EmptyState from "../ui/EmptyState";
import Spinner from "../ui/Spinner";

function BoardPage() {
  const { boardId } = useParams();

  const { isLoading, data: columns, error } = useColumns(boardId!);

  if (error) return <ErrorMessage />;
  if (!columns || columns.length === 0) return <EmptyState />;
  if (isLoading) return <Spinner />;
  console.log(columns);
  if (columns) return <ColumnList columns={columns} />;
}

export default BoardPage;
