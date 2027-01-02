import { userEvent } from "storybook/test";
import AppRoutes from "../../AppRoutes";
import { fakeBoards } from "../../stories/mockData";
import { renderWithProviders } from "../renderWithProviders";
import { screen, waitFor } from "@testing-library/react";

describe("Integration test for board", () => {
  test("Check routing to another board", async () => {
    const boards = fakeBoards(3);

    renderWithProviders(<AppRoutes />);

    await waitFor(() =>
      expect(
        screen.getByRole("link", { name: boards[0].title }),
      ).toHaveAttribute("aria-current"),
    );
    expect(
      screen.getByRole("link", { name: boards[1].title }),
    ).not.toHaveAttribute("aria-current");
    expect(
      screen.getByRole("link", { name: boards[2].title }),
    ).not.toHaveAttribute("aria-current");

    await userEvent.click(screen.getByRole("link", { name: boards[1].title }));

    await waitFor(() =>
      expect(
        screen.getByRole("link", { name: boards[1].title }),
      ).toHaveAttribute("aria-current"),
    );
  });

  test("Check redirection to not found when board id is not correct", async () => {
    renderWithProviders(<AppRoutes />, { route: "/board/randomId" });

    await waitFor(() =>
      expect(screen.getByText("Not found")).toBeInTheDocument(),
    );
  });

  test("Check rediction to not found when unknown endpoint", async () => {
    renderWithProviders(<AppRoutes />, { route: "/unknownEndpoint" });

    await waitFor(() =>
      expect(screen.getByText("Not found")).toBeInTheDocument(),
    );
  });
});
