import AppRoutes from "../../AppRoutes";
import { renderWithProviders } from "../renderWithProviders";
import { http, HttpResponse } from "msw";
import { screen, waitFor } from "@testing-library/react";
import { server } from "../../mocks/server";
import { fakeBoards } from "../../stories/mockData";

describe("Board page integration tests", () => {
  test("Check spinner and then the data", async () => {
    const boards = fakeBoards(3);
    renderWithProviders(<AppRoutes />, { route: "/boards" });

    expect(screen.getByLabelText("Loading")).toBeInTheDocument();

    await waitFor(() =>
      expect(
        screen.getByRole("link", { name: boards[0].title }),
      ).toHaveAttribute("aria-current"),
    );
  });

  test("Check error", async () => {
    server.use(
      http.get(`*/rest/v1/columns`, () => {
        return HttpResponse.json({ message: "..." }, { status: 500 });
      }),
    );

    renderWithProviders(<AppRoutes />, { route: "/boards" });
    await waitFor(() =>
      expect(screen.getByText("Sorry, the error happened")).toBeInTheDocument(),
    );
  });
});
