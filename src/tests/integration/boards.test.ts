import { renderHook, waitFor } from "@testing-library/react";
import { useBoards } from "../../hooks/boardHooks";
import { createWrapper } from "../createWrapper";
import { fakeBoards } from "../../stories/mockData";

describe("board hooks in MSW", () => {
  beforeEach(() => vi.clearAllMocks());
  const boardsExpected = fakeBoards(3);

  test("useBoards returns boards from the API", async () => {
    const { result } = renderHook(() => useBoards(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(boardsExpected);
  });
});
