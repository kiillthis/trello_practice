import { createPortal } from "react-dom";
import styles from "./CardModal.module.css";
import type { Card } from "./types";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { EditCard } from "../api/cards";

interface CardModalProps {
  onClose: () => void;
  onSubmit: (newCard: EditCard) => void;
  card: Card;
}

const todayString = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const createSchema = (card?: Card) =>
  z.object({
    title: z.string().min(5, "Card title must have at least 5 characters"),
    description: z
      .string()
      .nullish()
      .transform((s) => (s?.trim() ? s : null))
      .refine((s) => s === null || s.length >= 4, {
        message: "Description must have at least 4 characters",
      }),
    due_date: z
      .string()
      .nullish()
      .transform((s) => (s ? s : null))
      .refine((s) => s === null || s === card?.due_date || s >= todayString(), {
        message: "Due date cannot be in the past",
      }),
  });

type CardSchema = ReturnType<typeof createSchema>;
type FormInput = z.input<CardSchema>;
type FormOutput = z.output<CardSchema>;

function CardModal({ onClose, card, onSubmit }: CardModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    mode: "onChange",
    resolver: zodResolver(createSchema(card)),
    defaultValues: {
      title: card?.title ?? "",
      description: card?.description ?? "",
      due_date: card?.due_date ?? "",
    },
  });

  function buildNewCard(
    newTitle?: string,
    description?: string,
    dueDate?: string,
  ) {
    return {
      card: {
        title: newTitle,
        description: description,
        due_date: dueDate,
      },
      cardId: card.id,
    };
  }

  const saveChanges = (data: FormOutput) => {
    onSubmit(buildNewCard(data.title, data.description, data.due_date));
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
        <p>{card.title}</p>
        <input {...register("title")} />
        {errors.title && <span>{errors.title.message}</span>}

        <label>Description</label>
        <input {...register("description")} />
        {errors.description && <span>{errors.description.message}</span>}

        <input type="date" {...register("due_date")} />
        {errors.due_date && <span>{errors.due_date.message}</span>}
        <button type="submit">Edit</button>
        <button type="button" autoFocus onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>,
    document.body,
  );
}

export default CardModal;
