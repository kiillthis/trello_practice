import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import CardModal from "../../card/CardModal";
import { fakeCard } from "../../stories/mockData";
import type { Card } from "../../card/types";

describe("Card Modal tests", () => {
  test("Card modal has initial values", async () => {
    const card = {
      ...fakeCard,
      description: "description",
      due_date: "2026-12-01",
    };

    const { titleInput, descriptionInput, dueDateInput } = renderForm(card);
    expect(titleInput).toHaveValue(card.title);
    expect(descriptionInput).toHaveValue(card.description);
    expect(dueDateInput).toHaveValue(card.due_date);
  });

  test("Empty title has an error", async () => {
    const card = { ...fakeCard };
    const { titleInput, onSubmit } = renderForm(card);

    await userEvent.clear(titleInput);
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(await screen.findByText("Title is required")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("Successful saving", async () => {
    const card = { ...fakeCard };
    const { titleInput, onSubmit, onClose } = renderForm(card);

    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, "   New name  ");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        card: {
          title: "New name",
          description: card.description,
          due_date: card.due_date,
        },
        cardId: card.id,
      }),
    );
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("Cancel closes without saving", async () => {
    const card = { ...fakeCard };
    const { onClose, onSubmit } = renderForm(card);
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("Escape closes", async () => {
    const card = { ...fakeCard };
    const { titleInput, onClose, onSubmit } = renderForm(card);
    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, "New name {Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("Click on background closes the modal", async () => {
    const { onClose, onSubmit } = renderForm({ ...fakeCard });
    const form = screen.getByRole("form", { name: "Save editing" });

    await userEvent.click(form.parentElement!);

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("Click on the form does not close the modal", async () => {
    const { onClose } = renderForm({ ...fakeCard });
    const form = screen.getByRole("form", { name: "Save editing" });

    await userEvent.click(form);

    expect(onClose).not.toHaveBeenCalled();
  });
});

function renderForm(card: Card) {
  const onSubmit = vi.fn();
  const onClose = vi.fn();

  render(<CardModal card={card} onClose={onClose} onSubmit={onSubmit} />);

  const titleInput = screen.getByLabelText("Title");
  const descriptionInput = screen.getByLabelText("Description");
  const dueDateInput = screen.getByLabelText("Due date");
  return { onClose, onSubmit, titleInput, descriptionInput, dueDateInput };
}
