import styles from "./AddBoard.module.css";
import useNewBoardCreation from "../hooks/useNewBoardCreation";
import AddComponent from "../ui/AddComponent";

function AddBoard() {
  const { mutate } = useNewBoardCreation();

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
