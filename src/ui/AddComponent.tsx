import { useRef, useState } from "react";

export interface AddComponentProps {
  className: string;
  saveEntityText: string;
  addEntityText: string;
  onSubmit: (title: string) => void;
}

function AddComponent({
  className,
  saveEntityText,
  addEntityText,
  onSubmit,
}: AddComponentProps) {
  const [isAdding, setIsAdding] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  function createTitle() {
    const inputText = titleRef?.current?.value.trim();

    if (!inputText) {
      return;
    }
    onSubmit(inputText);
  }

  function close() {
    if (titleRef?.current?.value) {
      titleRef.current.value = "";
    }
    setIsAdding(false);
  }
  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        createTitle();
        close();
      }}
      onBlur={() => {
        close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
        }
      }}
    >
      {isAdding ? (
        <>
          <input autoFocus ref={titleRef} />
          <button onMouseDown={(e) => e.preventDefault()}>
            {saveEntityText}
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setIsAdding(true)}>
          {addEntityText}
        </button>
      )}
    </form>
  );
}

export default AddComponent;
