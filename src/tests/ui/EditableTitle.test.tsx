import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import EditableTitle from "../../ui/EditableTitle";

describe("EditableTitle tests", () => {
  test("Initial fitle is present", async () => {
    renderForm();
    const form = screen.queryByRole("form");
    const title = screen.queryByText("Old name");
    expect(form).not.toBeInTheDocument();
    expect(title).toBeInTheDocument();
  });

  test("Click opens the editing and keeps the init value", async () => {
    renderForm();
    await userEvent.click(screen.getByText("Old name"));

    expect(screen.getByRole("textbox")).toHaveValue("Old name");
  });

  test("Submitting gets new value", async () => {
    const { onSubmit } = renderForm();

    await userEvent.click(screen.getByText("Old name"));
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.type(input, "New name{Enter}");
    expect(onSubmit).toHaveBeenCalledWith("New name");
  });

  test("Escape shows title again", async () => {
    renderForm();

    await userEvent.click(screen.getByText("Old name"));
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByText("Old name")).toBeInTheDocument();
  });
});

function renderForm() {
  const onSubmit = vi.fn();
  render(<EditableTitle title="Old name" onSubmit={onSubmit} />);
  return { onSubmit };
}
