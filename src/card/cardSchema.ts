import type { Card } from "./types";
import { z } from "zod";

export type CardSchema = ReturnType<typeof createCardSchema>;
export type FormInput = z.input<CardSchema>;
export type FormOutput = z.output<CardSchema>;

const todayString = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export function createCardSchema(card?: Card) {
  return z.object({
    title: z.string().trim().min(1, "Title is required"),
    description: z
      .string()
      .nullish()
      .transform((s) => (s?.trim() ? s : null))
      .refine((s) => (s === null ? !card?.description : s.length >= 4), {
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
}
