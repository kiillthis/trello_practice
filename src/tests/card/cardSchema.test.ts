import { describe, expect, test } from "vitest";
import { createCardSchema } from "../../card/cardSchema";
import type { Card } from "../../card/types";

describe("Card schema tests", () => {
  test("Successful update", () => {
    const card = {
      title: "card name",
      due_date: getDate(5),
      description: "description",
    } as Card;

    const result = createCardSchema(card).safeParse({
      title: "new card name",
      due_date: getDate(2),
      description: "new description",
    });

    expect(result.success).toBe(true);
    expect(result.data?.title).toBe("new card name");
    expect(result.data?.description).toBe("new description");
    expect(result.data?.due_date).toBe(getDate(2));
  });

  test("Only spaces in the title", () => {
    const card = {
      title: "card name",
      due_date: getDate(5),
      description: "description",
    } as Card;

    const result = createCardSchema(card).safeParse({
      title: "   ",
      due_date: getDate(),
      description: "description",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe("Title is required");
  });

  test("Empty title", () => {
    const card = {
      title: "card name",
      due_date: getDate(5),
      description: "description",
    } as Card;

    const result = createCardSchema(card).safeParse({
      title: "",
      due_date: getDate(),
      description: "description",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe("Title is required");
  });

  test("Trim title", () => {
    const card = {
      title: "card name",
      due_date: getDate(5),
      description: "description",
    } as Card;

    const result = createCardSchema(card).safeParse({
      title: " new name  ",
      due_date: getDate(),
      description: "description",
    });

    expect(result.success).toBe(true);
    expect(result.data?.title).toBe("new name");
  });

  test("Expired due date", () => {
    const card = { title: "card name" } as Card;

    const result = createCardSchema(card).safeParse({
      title: "   new name  ",
      due_date: getDate(-1),
      description: "description",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe(
      "Due date cannot be in the past",
    );
  });
  test("Due date is today", () => {
    const card = { title: "card name" } as Card;

    const result = createCardSchema(card).safeParse({
      title: "new name",
      due_date: getDate(),
      description: "description",
    });

    expect(result.success).toBe(true);
  });

  test("Overdue but unchanged due date is valid", () => {
    const overdue = getDate(-2);
    const card = { due_date: overdue } as Card;

    const result = createCardSchema(card).safeParse({
      title: "title",
      due_date: overdue,
      description: "description",
    });

    expect(result.success).toBe(true);
  });

  test("Null for description", () => {
    const card = {
      title: "card name",
      due_date: getDate(5),
      description: "description",
    } as Card;

    const result = createCardSchema(card).safeParse({
      title: "title",
      description: null,
    });

    expect(result.success).toBe(true);
  });

  test("Short description", () => {
    const card = {
      title: "card name",
      due_date: getDate(5),
      description: "description",
    } as Card;

    const result = createCardSchema(card).safeParse({
      title: "title",
      description: "des",
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe(
      "Description must have at least 4 characters",
    );
  });

  test("Null description", () => {
    const card = {
      title: "card name",
      due_date: getDate(5),
      description: "description",
    } as Card;

    const result = createCardSchema(card).safeParse({
      title: "title",
      description: null,
    });

    expect(result.success).toBe(true);
  });

  test("Null fields", () => {
    const result = createCardSchema().safeParse({
      title: "title",
      description: "",
      due_date: "",
    });

    expect(result.success).toBe(true);
    expect(result.data?.description).toBeNull();
    expect(result.data?.due_date).toBeNull();
  });
});

function getDate(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}
