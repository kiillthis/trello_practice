import styles from "./AddCard.module.css";
import useNewCardCreation from "../hooks/useNewCardCreation";
import AddComponent from "../layout/AddComponent";

interface AddCardProps {
  columnId: string;
  newPosition: number;
  boardId: string;
}

function AddCard({ columnId, newPosition, boardId }: AddCardProps) {
  const { mutate } = useNewCardCreation(boardId);

  function createCard(input: string) {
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
      customizer={{
        styleName: styles.addCard,
        saveEntityText: "Save card",
        addEntityText: "Add card",
      }}
      onSubmit={(title) => mutate(createCard(title))}
    />
  );
}

export default AddCard;
