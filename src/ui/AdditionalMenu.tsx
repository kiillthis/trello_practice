import { useState } from "react";
import styles from "./AdditionalMenu.module.css";
import ConfirmDialog from "./ConfirmDialog";

interface AdditionalMenuProps {
  onSubmit: () => void;
  text: string;
}

function AdditionalMenu({ onSubmit, text }: AdditionalMenuProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className={styles.deleteMenu}>
      <button onClick={() => setShowModal(true)}>...</button>
      {showModal && (
        <ConfirmDialog
          onDelete={onSubmit}
          onClose={() => setShowModal(false)}
          text={text}
        />
      )}
    </div>
  );
}

export default AdditionalMenu;
