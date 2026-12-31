import userEvent from "@testing-library/user-event";
import AddColumn from "../../column/AddColumn";
import { renderWithProviders } from "../renderWithProviders";
import { screen, waitFor } from "@testing-library/react";
import { createColumn } from "../../api/columns";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/columns");

describe("AddColumn tests", () => {
  test("Add a new column with data", async () => {
    const expectedColumn = {
      column: {
        title: "New name",
        position: 2,
      },
      boardId: "board-id",
    };

    renderWithProviders(<AddColumn boardId="board-id" newPosition={2} />);

    await userEvent.click(screen.getByRole("button", { name: "Add column" }));
    await userEvent.type(screen.getByRole("textbox"), "New name{Enter}");

    await waitFor(() =>
      expect(createColumn).toHaveBeenCalledWith(
        expectedColumn,
        expect.anything(),
      ),
    );
  });
});
