import { renderWithProviders } from "../renderWithProviders";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ColumnElement from "../../column/ColumnElement";
import { fakeColumn } from "../../stories/mockData";
import { deleteColumn, editColumn } from "../../api/columns";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/columns");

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

    await userEvent.click(screen.getByRole("button", { name: column.title }));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(editColumn).toHaveBeenCalledWith(
        {
          column: {
            title: column.title,
          },
          columnId: column.id,
        },
        expect.anything(),
      ),
    );
  });
});
