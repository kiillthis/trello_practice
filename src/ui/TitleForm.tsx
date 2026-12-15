import { useState } from "react";

interface TitleFormProps {
  initialValue: string;
  onSubmit: (title: string) => void;
  onClose: () => void;
}

function TitleForm({ initialValue, onSubmit, onClose }: TitleFormProps) {
  const [draft, setDraft] = useState(initialValue);

  function saveChanges() {
    const text = draft.trim();
    if (text && text !== initialValue) {
      onSubmit(text);
    }

    onClose();
  }

  return (
    <>
      <form
        onBlur={saveChanges}
        onSubmit={(e) => {
          e.preventDefault();
          saveChanges();
        }}
      >
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
          }}
        />
        <button onMouseDown={(e) => e.preventDefault()}>Save</button>
      </form>
    </>
  );
}

export default TitleForm;
