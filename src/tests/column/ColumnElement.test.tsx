import { renderWithProviders } from "../renderWithProviders";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ColumnElement from "../../column/ColumnElement";
import { fakeColumn } from "../../stories/mockData";
import { deleteColumn, editColumn } from "../../api/columns";
import "@testing-library/jest-dom/vitest";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/columns");

vi.mock("@dnd-kit/react/sortable", () => ({
  useSortable: () => ({
    ref: () => {},
    handleRef: () => {},
    isDragging: false,
  }),
}));

describe("ColumnElement tests", () => {
  beforeEach(() => vi.clearAllMocks());
  test("Delete column by its column id", async () => {
    const column = { ...fakeColumn(0) };
    renderWithProviders(
      <ColumnElement column={column} boardId="board-1" index={0} />,
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Delete column" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));

    await waitFor(() =>
      expect(deleteColumn).toHaveBeenCalledWith(column.id, expect.anything()),
    );
  });

  test("Rename column name by its column id", async () => {
    const column = { ...fakeColumn(0) };
    renderWithProviders(
      <ColumnElement column={column} boardId="board-1" index={0} />,
    );

    await userEvent.click(screen.getByText(column.title));
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.type(input, "New title{Enter}");

    await waitFor(() =>
      expect(editColumn).toHaveBeenCalledWith(
        {
          column: {
            title: "New title",
          },
          columnId: column.id,
        },
        expect.anything(),
      ),
    );
  });
});
