import { createPortal } from "react-dom";
import styles from "./CardModal.module.css";
import type { Card } from "./types";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import type { EditCard } from "../api/cards";
import {
  createCardSchema,
  type FormInput,
  type FormOutput,
} from "./cardSchema";

interface CardModalProps {
  onClose: () => void;
  onSubmit: (newCard: EditCard) => void;
  card: Card;
}

function CardModal({ onClose, card, onSubmit }: CardModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    mode: "onChange",
    resolver: zodResolver(createCardSchema(card)),
    defaultValues: {
      title: card?.title ?? "",
      description: card?.description ?? "",
      due_date: card?.due_date ?? "",
    },
  });

  const saveChanges = (data: FormOutput) => {
    onSubmit({ card: data, cardId: card.id });
    onClose();
  };

  return createPortal(
    <div
      className={styles.cardModalOverlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <form
        className={styles.cardModal}
        aria-label="Save editing"
        onSubmit={handleSubmit(saveChanges)}
      >
        <label>
          Title
          <input {...register("title")} />
        </label>
        {errors.title && <span>{errors.title.message}</span>}

        <label>
          Description
          <input {...register("description")} />
        </label>
        {errors.description && <span>{errors.description.message}</span>}

        <label>
          Due date
          <input type="date" {...register("due_date")} />
        </label>
        {errors.due_date && <span>{errors.due_date.message}</span>}
        <button type="submit">Save</button>
        <button type="button" autoFocus onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>,
    document.body,
  );
}

export default CardModal;
