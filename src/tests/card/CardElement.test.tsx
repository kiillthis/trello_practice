import { screen, waitFor } from "@testing-library/react";
import { deleteCard, editCard } from "../../api/cards";
import CardElement from "../../card/CardElement";
import { fakeCard } from "../../stories/mockData";
import { renderWithProviders } from "../renderWithProviders";
import userEvent from "@testing-library/user-event";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/cards");

describe("CardElement tests", () => {
  beforeEach(() => vi.clearAllMocks());
  test("Delete in the menu calls deleteCard with the card id", async () => {
    const card = { ...fakeCard };
    renderWithProviders(
      <CardElement card={card} boardId="board-1" index={0} />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Delete card" }));
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));

    await waitFor(() =>
      expect(deleteCard).toHaveBeenCalledWith(card.id, expect.anything()),
    );
  });

  test("Click open the modal window", async () => {
    const card = { ...fakeCard };
    renderWithProviders(
      <CardElement card={card} boardId="board-1" index={0} />,
    );

    await userEvent.click(screen.getByRole("button", { name: card.title }));

    const form = screen.getByRole("form", { name: "Save editing" });

    expect(form).toBeInTheDocument();
  });

  test("Save in modal calls editCard", async () => {
    const card = { ...fakeCard };
    renderWithProviders(
      <CardElement card={card} boardId="board-1" index={0} />,
    );

    await userEvent.click(screen.getByRole("button", { name: card.title }));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(editCard).toHaveBeenCalledWith(
        {
          card: {
            title: card.title,
            description: null,
            due_date: null,
          },
          cardId: card.id,
        },
        expect.anything(),
      ),
    );
  });
});
