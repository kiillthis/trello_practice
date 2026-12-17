import { useState } from "react";
import styles from "./AdditionalMenu.module.css";
import ConfirmDialog from "./ConfirmDialog";
import { createPortal } from "react-dom";
import { EntityType } from "../utils/entityEnum";

interface AdditionalMenuProps {
  entityId: string;
  entityType: EntityType;
}

function AdditionalMenu({ entityId, entityType }: AdditionalMenuProps) {
  const [showModal, setShowModal] = useState(false);

  function deleteEntity() {
    if (entityType === EntityType.Card) {
      console.log("deleting card...", entityId);
    }
  }

  return (
    <div aria-label="Delete menu" className={styles.deleteMenu}>
      <button onClick={() => setShowModal(true)}>...</button>
      {showModal &&
        createPortal(
          <ConfirmDialog
            onDelete={deleteEntity}
            onClose={() => setShowModal(false)}
          />,
          document.body,
        )}
    </div>
  );
}

export default AdditionalMenu;
