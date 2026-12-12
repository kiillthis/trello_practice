export interface EditableTitleProps {
  title: string;
}
function EditableTitle({ title }: EditableTitleProps) {
  return <div>{title}</div>;
}

export default EditableTitle;
