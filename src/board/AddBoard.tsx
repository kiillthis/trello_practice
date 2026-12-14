import styles from "./AddBoard.module.css";
import useNewBoardCreation from "../hooks/useNewBoardCreation";
import AddComponent from "../ui/AddComponent";
import { useNavigate } from "react-router";

function AddBoard() {
  const { mutate } = useNewBoardCreation();
  const navigate = useNavigate();

  return (
    <AddComponent
      className={styles.addBoard}
      saveEntityText="Save board"
      addEntityText="Add board"
      onSubmit={(title) =>
        mutate(title, {
          onSuccess: (board) => {
            navigate(`/boards/${board.id}`);
          },
        })
      }
    />
  );
}

export default AddBoard;
