import { render, screen } from "@testing-library/react";
import Spinner from "../../ui/Spinner";
import ErrorMessage from "../../ui/ErrorMessage";
import EmptyState from "../../ui/EmptyState";

describe("Spinner tests", () => {
  test("Spinner is in loading", () => {
    render(<Spinner />);
    const spinner = screen.getByRole("status", { name: "Loading" });
    expect(spinner).toBeInTheDocument();
  });
});

describe("ErrorMessage tests", () => {
  test("ErrorMessage is present", () => {
    render(<ErrorMessage />);
    const msg = screen.getByText("Sorry, the error happened");
    expect(msg).toBeInTheDocument();
  });
});

describe("EmptyState tests", () => {
  test("EmptyState is present", () => {
    render(<EmptyState />);
    const msg = screen.getByText("No data");
    expect(msg).toBeInTheDocument();
  });
});
