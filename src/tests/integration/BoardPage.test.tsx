import AppRoutes from "../../AppRoutes";
import { renderWithProviders } from "../renderWithProviders";
import { screen } from "@testing-library/react";

describe("Board page integration tests", () => {
  test("Check spinner and then the data", async () => {
    renderWithProviders(<AppRoutes />, { route: "/boards" });

    expect(screen.getByLabelText("Loading")).toBeInTheDocument();
  });

  test("Check error", () => {});
});
