import { useState } from "react";

export interface EditableTitleProps {
  title: string;
  onSubmit: (title: string) => void;
}
function EditableTitle({ title, onSubmit }: EditableTitleProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(title);

  function saveChanges() {
    const newText = newName.trim();
    if (!newText) {
      setNewName(title);
      setIsEditing(false);
      return;
    }

    if (title.localeCompare(newText) !== 0) {
      onSubmit(newText);
    }
    setIsEditing(false);
  }

  return (
    <>
      {isEditing ? (
        <form
          onBlur={saveChanges}
          onSubmit={(e) => {
            e.preventDefault();
            saveChanges();
          }}
        >
          <input
            autoFocus
            value={newName}
            onChange={(e) => {
              setNewName(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsEditing(false);
              }
            }}
          />
          <button onMouseDown={(e) => e.preventDefault()}>Save</button>
        </form>
      ) : (
        <div
          onClick={() => {
            setIsEditing(true);
            setNewName(title);
          }}
        >
          {title}
        </div>
      )}
    </>
  );
}

export default EditableTitle;
