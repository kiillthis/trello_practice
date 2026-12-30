import { describe, expect, test } from "vitest";
import { createCardSchema } from "../../../card/cardSchema";
import type { Card } from "../../../card/types";
import { z } from "zod";

const schema = createCardSchema();

type EditCard = Partial<Card>;

describe("Card scheme tests", () => {
  test("Only spaces in the title", () => {
    const invalidData: EditCard = {
      title: "    ",
      due_date: getDate(7),
    };

    testData(invalidData, "Title is required");
  });

  test("Empty title", () => {
    const invalidData: EditCard = {
      title: "",
      due_date: getDate(7),
      description: "description",
    };

    testData(invalidData, "Title is required");
  });
  test("Expired due date", () => {
    const invalidData: EditCard = {
      title: "title",
      due_date: getDate(-5),
      description: "description",
    };

    testData(invalidData, "Due date cannot be in the past");
  });
  test("Due date is today", () => {
    const invalidData: EditCard = {
      title: "title",
      due_date: getDate(),
      description: "description",
    };

    testData(invalidData, "Due date cannot be in the past");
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
});

function testData(input: EditCard, expectedErrorText: string) {
  try {
    schema.parse(input);
  } catch (error) {
    if (error instanceof z.ZodError) {
      expect(error.issues[0].message).toBe(expectedErrorText);
    }
  }
}

function getDate(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}
