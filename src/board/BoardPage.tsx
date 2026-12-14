import useColumns from "../hooks/useColumns";
import ColumnList from "../column/ColumnList";
import ErrorMessage from "../ui/ErrorMessage";
import EmptyState from "../ui/EmptyState";
import Spinner from "../ui/Spinner";
import styles from "./BoardPage.module.css";

export interface BoardPageProps {
  boardId: string;
}

function BoardPage({ boardId }: BoardPageProps) {
  const { isLoading, data: columns, error } = useColumns(boardId);

  if (error) return <ErrorMessage />;
  if (isLoading) return <Spinner />;
  if (!columns || columns.length === 0) return <EmptyState />;
  return (
    <div className={styles.boardPage}>
      <ColumnList columns={columns} boardId={boardId} />
    </div>
  );
}

export default BoardPage;
