import userEvent from "@testing-library/user-event";
import { screen, waitFor } from "@testing-library/react";
import { Route, Routes, useParams } from "react-router";
import BoardTab from "../../board/BoardTab";
import { deleteBoard, editBoard } from "../../api/boards";
import { fakeBoards } from "../../stories/mockData";
import { renderWithProviders } from "../renderWithProviders";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/boards");

function BoardPageStub() {
  const { boardId } = useParams();
  return <p>Board page {boardId}</p>;
}

const boards = fakeBoards(3);

function renderTabs(route: string) {
  return renderWithProviders(
    <>
      {boards.map((board) => (
        <BoardTab key={board.id} board={board} />
      ))}
      <Routes>
        <Route path="/boards" element={<p>Boards list</p>} />
        <Route path="/boards/:boardId" element={<BoardPageStub />} />
      </Routes>
    </>,
    { route },
  );
}

async function deleteViaMenu(boardIndex: number) {
  const deleteButtons = screen.getAllByRole("button", { name: "Delete board" });
  await userEvent.click(deleteButtons[boardIndex]);
  await userEvent.click(screen.getByRole("button", { name: "Delete" }));
}

describe("BoardTab tests", () => {
  beforeEach(() => vi.clearAllMocks());

  test("Click on tab navigates to its board", async () => {
    renderTabs("/boards");

    await userEvent.click(screen.getByRole("link", { name: boards[1].title }));

    expect(
      await screen.findByText(`Board page ${boards[1].id}`),
    ).toBeInTheDocument();
  });

  test("Current board is highlighted", () => {
    renderTabs(`/boards/${boards[1].id}`);

    expect(screen.getByRole("link", { name: boards[1].title })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("Inactive boards are not highlighted", () => {
    renderTabs(`/boards/${boards[1].id}`);

    expect(
      screen.getByRole("link", { name: boards[0].title }),
    ).not.toHaveAttribute("aria-current");
    expect(
      screen.getByRole("link", { name: boards[2].title }),
    ).not.toHaveAttribute("aria-current");
  });

  test("Rename board on double click", async () => {
    renderTabs("/boards");

    await userEvent.dblClick(
      screen.getByRole("link", { name: boards[0].title }),
    );
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.type(input, "New title{Enter}");

    expect(editBoard).toHaveBeenCalledWith(
      { board: { title: "New title" }, boardId: boards[0].id },
      expect.anything(),
    );
    expect(editBoard).toHaveBeenCalledTimes(1);
  });

  test("Deleting the active board navigates to the boards list", async () => {
    vi.mocked(deleteBoard).mockResolvedValue(null);
    renderTabs(`/boards/${boards[1].id}`);

    await deleteViaMenu(1);

    expect(await screen.findByText("Boards list")).toBeInTheDocument();
    expect(deleteBoard).toHaveBeenCalledWith(boards[1].id, expect.anything());
  });

  test("Deleting an inactive board keeps the current page", async () => {
    vi.mocked(deleteBoard).mockResolvedValue(null);
    renderTabs(`/boards/${boards[1].id}`);

    await deleteViaMenu(2);

    await waitFor(() =>
      expect(deleteBoard).toHaveBeenCalledWith(boards[2].id, expect.anything()),
    );
    expect(screen.getByText(`Board page ${boards[1].id}`)).toBeInTheDocument();
    expect(screen.queryByText("Boards list")).not.toBeInTheDocument();
  });
});
