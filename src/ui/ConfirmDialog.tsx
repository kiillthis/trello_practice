import { createPortal } from "react-dom";
import styles from "./ConfirmDialog.module.css";

interface ConfirmDialogProps {
  onDelete: () => void;
  onClose: () => void;
  text: string;
}
function ConfirmDialog({ onDelete, onClose, text }: ConfirmDialogProps) {
  return createPortal(
    <div
      className={styles.confirmationDialogOverlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <form
        className={styles.confirmationDialog}
        aria-label="Delete confirmation"
        onSubmit={(e) => {
          e.preventDefault();
          onDelete();
          onClose();
        }}
      >
        <p>{text}</p>
        <button type="submit">Delete</button>
        <button type="button" autoFocus onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>,
    document.body,
  );
}

export default ConfirmDialog;
