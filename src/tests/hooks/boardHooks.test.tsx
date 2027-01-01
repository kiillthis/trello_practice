import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useBoards, useCreateBoard } from "../../hooks/boardHooks";
import { createBoard, getBoards } from "../../api/boards";
import { fakeBoards } from "../../stories/mockData";
import { createWrapper } from "../createWrapper";

vi.mock("../../api/supabase", () => ({ supabase: {} }));
vi.mock("../../api/boards");

describe("board hooks", () => {
  beforeEach(() => vi.clearAllMocks());

  test("useBoards returns boards from the API", async () => {
    const boards = fakeBoards(2);
    vi.mocked(getBoards).mockResolvedValue(boards);

    const { result } = renderHook(() => useBoards(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(boards);
    expect(getBoards).toHaveBeenCalledTimes(1);
  });

  test("useCreateBoard refetches the boards list", async () => {
    const [oldBoard, newBoard] = fakeBoards(2);
    vi.mocked(getBoards)
      .mockResolvedValueOnce([oldBoard])
      .mockResolvedValueOnce([oldBoard, newBoard]);
    vi.mocked(createBoard).mockResolvedValue(newBoard);

    const { result } = renderHook(
      () => ({ boards: useBoards(), createBoard: useCreateBoard() }),
      { wrapper: createWrapper() },
    );

    await waitFor(() => expect(result.current.boards.data).toEqual([oldBoard]));

    result.current.createBoard.mutate(newBoard.title);

    await waitFor(() =>
      expect(result.current.boards.data).toEqual([oldBoard, newBoard]),
    );
    expect(createBoard).toHaveBeenCalledWith(newBoard.title, expect.anything());
    expect(getBoards).toHaveBeenCalledTimes(2);
  });
});
