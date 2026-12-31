import userEvent from "@testing-library/user-event";
import AddCard from "../../card/AddCard";
import { renderWithProviders } from "../renderWithProviders";
import { screen, waitFor } from "@testing-library/react";
import { createCard } from "../../api/cards";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/cards");

describe("AddCard tests", () => {
  test("Add a new card with data", async () => {
    const expectedCard = {
      card: {
        title: "New card",
        position: 5,
      },
      columnId: "column-id",
    };
    renderWithProviders(
      <AddCard columnId="column-id" boardId="board-1" newPosition={5} />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Add card" }));
    await userEvent.type(screen.getByRole("textbox"), "New card{Enter}");

    await waitFor(() =>
      expect(createCard).toHaveBeenCalledWith(expectedCard, expect.anything()),
    );
  });
});
