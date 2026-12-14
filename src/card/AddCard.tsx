import styles from "./AddCard.module.css";
import useNewCardCreation from "../hooks/useNewCardCreation";
import AddComponent from "../ui/AddComponent";

interface AddCardProps {
  columnId: string;
  newPosition: number;
  boardId: string;
}

function AddCard({ columnId, newPosition, boardId }: AddCardProps) {
  const { mutate } = useNewCardCreation(boardId);

  function buidlNewCard(input: string) {
    return {
      card: {
        title: input,
        position: newPosition,
      },
      columnId,
    };
  }
  return (
    <AddComponent
      className={styles.addCard}
      saveEntityText={"Save card"}
      addEntityText={"Add card"}
      onSubmit={(title) => mutate(buidlNewCard(title))}
    />
  );
}

export default AddCard;
