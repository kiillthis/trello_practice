import { screen, waitFor } from "@testing-library/react";
import { userEvent } from "storybook/test";
import { deleteCard } from "../../api/cards";
import CardElement from "../../card/CardElement";
import { fakeCard } from "../../stories/mockData";
import { renderWithProviders } from "../renderWithProviders";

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
});
