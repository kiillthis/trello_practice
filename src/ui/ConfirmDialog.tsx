import styles from "./ConfirmDialog.module.css";

interface ConfirmDialog {
  onDelete: () => void;
  onClose: () => void;
}
function ConfirmDialog(confirmDetails: ConfirmDialog) {
  return (
    <div className={styles.confirmationDialogOverlay}>
      <form
        className={styles.confirmationDialog}
        aria-label="Delete confirmation"
        onBlur={confirmDetails.onClose}
        onSubmit={(e) => {
          e.preventDefault();
          confirmDetails.onDelete();
          confirmDetails.onClose();
        }}
      >
        <p>Are you sure to remove?</p>
        <button type="submit" onMouseDown={(e) => e.preventDefault()}>
          Yes.
        </button>
        <button type="button" autoFocus onClick={confirmDetails.onClose}>
          No.
        </button>
      </form>
    </div>
  );
}

export default ConfirmDialog;
