import styles from "./AddBoard.module.css";
import useNewBoardCreation from "../hooks/useNewBoardCreation";
import AddComponent from "../layout/AddComponent";

function AddBoard() {
  const { mutate } = useNewBoardCreation();

  return (
    <AddComponent
      customizer={{
        styleName: styles.addBoard,
        saveEntityText: "Save board",
        addEntityText: "Add board",
      }}
      onSubmit={(title) => mutate(title)}
    />
  );
}

export default AddBoard;
