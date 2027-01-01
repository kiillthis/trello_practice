import { renderHook, waitFor } from "@testing-library/react";
import { useColumns, useCreateColumn } from "../../hooks/columnHooks";
import { createColumn, getColumns } from "../../api/columns";
import { fakeColumn, fakeColumns } from "../../stories/mockData";
import { createWrapper } from "../createWrapper";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/columns");

const boardId = "board-1";

describe("column hooks", () => {
  beforeEach(() => vi.clearAllMocks());

  test("useColumns loads columns of the given board", async () => {
    const columns = fakeColumns(2);
    vi.mocked(getColumns).mockResolvedValue(columns);

    const { result } = renderHook(() => useColumns(boardId), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(columns);
    expect(getColumns).toHaveBeenCalledWith(boardId);
    expect(getColumns).toHaveBeenCalledTimes(1);
  });

  test("useCreateColumn refetches columns of the board", async () => {
    const oldColumn = fakeColumn(0);
    const newColumn = fakeColumn(1);
    vi.mocked(getColumns)
      .mockResolvedValueOnce([oldColumn])
      .mockResolvedValueOnce([oldColumn, newColumn]);
    vi.mocked(createColumn).mockResolvedValue(null);

    const { result } = renderHook(
      () => ({
        columns: useColumns(boardId),
        createColumn: useCreateColumn(boardId),
      }),
      { wrapper: createWrapper() },
    );

    await waitFor(() =>
      expect(result.current.columns.data).toEqual([oldColumn]),
    );

    const payload = {
      column: { title: newColumn.title, position: newColumn.position },
      boardId,
    };
    result.current.createColumn.mutate(payload);

    await waitFor(() =>
      expect(result.current.columns.data).toEqual([oldColumn, newColumn]),
    );
    expect(createColumn).toHaveBeenCalledWith(payload, expect.anything());
    expect(getColumns).toHaveBeenCalledTimes(2);
  });
});
