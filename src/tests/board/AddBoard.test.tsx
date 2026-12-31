import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router";
import AddBoard from "../../board/AddBoard";
import { createBoard } from "../../api/boards";
import { renderWithProviders } from "../renderWithProviders";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/boards");

describe("AddBoard tests", () => {
  beforeEach(() => vi.clearAllMocks());

  test("Creates a board and navigates to it", async () => {
    vi.mocked(createBoard).mockResolvedValue({
      id: "new-board-id",
      title: "New board",
      created_at: "2026-12-01T10:00:00Z",
      updated_at: "2026-12-01T10:00:00Z",
    });

    renderWithProviders(
      <Routes>
        <Route path="/boards" element={<AddBoard />} />
        <Route path="/boards/:boardId" element={<p>Board page</p>} />
      </Routes>,
      { route: "/boards" },
    );

    await userEvent.click(screen.getByRole("button", { name: "Add board" }));
    await userEvent.type(screen.getByRole("textbox"), "New board{Enter}");

    expect(await screen.findByText("Board page")).toBeInTheDocument();
    expect(createBoard).toHaveBeenCalledWith("New board", expect.anything());
    expect(createBoard).toHaveBeenCalledTimes(1);
  });
});
