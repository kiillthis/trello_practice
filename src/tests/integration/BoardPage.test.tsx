import AppRoutes from "../../AppRoutes";
import { renderWithProviders } from "../renderWithProviders";
import { http, HttpResponse } from "msw";
import { screen, waitFor } from "@testing-library/react";
import { server } from "../../mocks/server";

describe("Board page integration tests", () => {
  test("Check spinner and then the data", async () => {
    renderWithProviders(<AppRoutes />, { route: "/boards" });

    expect(screen.getByLabelText("Loading")).toBeInTheDocument();

    await waitFor(() =>
      expect(screen.getByText("Column 1")).toBeInTheDocument(),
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
