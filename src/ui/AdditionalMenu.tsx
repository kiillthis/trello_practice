import { useState } from "react";
import styles from "./AdditionalMenu.module.css";
import ConfirmDialog from "./ConfirmDialog";

interface AdditionalMenuProps {
  onSubmit: () => void;
}

function AdditionalMenu({ onSubmit }: AdditionalMenuProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className={styles.deleteMenu}>
      <button aria-label="Delete card" onClick={() => setShowModal(true)}>
        ...
      </button>
      {showModal && (
        <ConfirmDialog
          onDelete={() => onSubmit()}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default AdditionalMenu;
