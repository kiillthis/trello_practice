import styles from "./AddBoard.module.css";
import useNewBoardCreation from "../hooks/useNewBoardCreation";
import AddComponent from "../ui/AddComponent";
import { useNavigate } from "react-router";

function AddBoard() {
  const navigate = useNavigate();
  const { mutate } = useNewBoardCreation(navigate);

  return (
    <AddComponent
      className={styles.addBoard}
      saveEntityText={"Save board"}
      addEntityText={"Add board"}
      onSubmit={mutate}
    />
  );
}

export default AddBoard;
