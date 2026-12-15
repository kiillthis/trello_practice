import { useState } from "react";

export interface EditableTitleProps {
  title: string;
  onSubmit: (title: string) => void;
}
function EditableTitle({ title, onSubmit }: EditableTitleProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(title);

  function saveChanges(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const newText = newName?.trim();
    if (!newText) {
      setNewName(title);
      setIsEditing(false);
      return;
    }
    onSubmit(newText);
    setIsEditing(false);
  }

  return (
    <>
      {isEditing ? (
        <form
          onBlur={(e) => {
            e.preventDefault();
            setNewName(title);
            setIsEditing(false);
          }}
          onSubmit={(e) => saveChanges(e)}
        >
          <input
            autoFocus
            value={newName}
            onChange={(e) => {
              setNewName(e.target.value);
            }}
          />
          <button onMouseDown={(e) => e.preventDefault()}>Save</button>
        </form>
      ) : (
        <div onClick={() => setIsEditing(true)}>{title}</div>
      )}
    </>
  );
}

export default EditableTitle;
