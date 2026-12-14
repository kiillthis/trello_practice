import { useRef, useState } from "react";

export interface AddComponentProps {
  customizer: {
    styleName: string;
    saveEntityText: string;
    addEntityText: string;
  };
  onSubmit: (title: string) => void;
}

function AddComponent(props: AddComponentProps) {
  const [isAdding, setIsAdding] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  function createTitle() {
    const inputText = titleRef?.current?.value.trim();

    if (!inputText) {
      return;
    }
    props.onSubmit(inputText);
  }

  function close() {
    if (titleRef?.current?.value) {
      titleRef.current.value = "";
    }
    setIsAdding(false);
  }
  return (
    <form
      className={props.customizer.styleName}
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
            {props.customizer.saveEntityText}
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setIsAdding(true)}>
          {props.customizer.addEntityText}
        </button>
      )}
    </form>
  );
}

export default AddComponent;
