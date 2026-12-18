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

type OmitUndefined<T> = {
  [K in keyof T as undefined extends T[K] ? never : K]: T[K];
} & {
  [K in keyof T as undefined extends T[K] ? K : never]?: Exclude<
    T[K],
    undefined
  >;
};

const omitUndefined = <T extends object>(obj: T) =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined),
  ) as OmitUndefined<T>;
const todayString = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const schema = z
  .object({
    title: z.string().min(5, "Card title must have at least 5 characters"),
    description: z
      .string()
      .optional()
      .transform((s) => (s?.trim() ? s : undefined))
      .refine((s) => s === undefined || s.length >= 4, {
        message: "Description must have at least 4 characters",
      }),
    due_date: z
      .string()
      .optional()
      .transform((s) => (s ? s : undefined))
      .refine((s) => s === undefined || s >= todayString(), {
        message: "Due date cannot be in the past",
      }),
  })
  .transform(omitUndefined);

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

function CardModal({ onClose, card, onSubmit }: CardModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInput, any, FormOutput>({
    mode: "onChange",
    resolver: zodResolver(schema),
    defaultValues: {
      title: card?.title ?? "",
      description: card?.description ?? "",
      due_date: card?.due_date
        ? new Date(card.due_date).toISOString().slice(0, 10)
        : "",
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
