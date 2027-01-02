import AppRoutes from "../../AppRoutes";
import { renderWithProviders } from "../renderWithProviders";
import { http } from "msw";
import { screen } from "@testing-library/react";
import { server } from "../../mocks/server";
import { waitFor } from "@testing-library/react";

describe("Board page integration tests", () => {
  test("Check spinner and then the data", async () => {
    renderWithProviders(<AppRoutes />, { route: "/boards" });

    expect(screen.getByLabelText("Loading")).toBeInTheDocument();
  });

  test("Check error", async () => {
    server.use(
      http.get(`*/rest/v1/boards`, () => {
        throw Error("Synthetic error");
      }),
    );

    renderWithProviders(<AppRoutes />, { route: "/boards" });
    waitFor(() =>
      expect(screen.getByText("Sorry, the error happened")).toBeInTheDocument(),
    );
  });
});
