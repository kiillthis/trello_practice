import { useState } from "react";
import TitleForm from "./TitleForm";

export interface EditableTitleProps {
  title: string;
  onSubmit: (title: string) => void;
}
function EditableTitle({ title, onSubmit }: EditableTitleProps) {
  const [isEditing, setIsEditing] = useState(false);

  return isEditing ? (
    <TitleForm
      initialValue={title}
      onSubmit={onSubmit}
      onClose={() => setIsEditing(false)}
    />
  ) : (
    <div onClick={() => setIsEditing(true)}>{title}</div>
  );
}

export default EditableTitle;
