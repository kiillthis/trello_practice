import { createPortal } from "react-dom";
import styles from "./ConfirmDialog.module.css";

interface ConfirmDialogProps {
  onDelete: () => void;
  onClose: () => void;
}
function ConfirmDialog(confirmDetails: ConfirmDialogProps) {
  return createPortal(
    <div
      className={styles.confirmationDialogOverlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) confirmDetails.onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") confirmDetails.onClose();
      }}
    >
      <form
        className={styles.confirmationDialog}
        aria-label="Delete confirmation"
        onSubmit={() => {
          confirmDetails.onDelete();
          confirmDetails.onClose();
        }}
      >
        <p>Are you sure to remove?</p>
        <button type="submit">Delete.</button>
        <button type="button" autoFocus onClick={confirmDetails.onClose}>
          Cancel.
        </button>
      </form>
    </div>,
    document.body,
  );
}

export default ConfirmDialog;
