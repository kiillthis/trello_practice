import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import EditableTitle from "../../ui/EditableTitle";

describe("EditableTitle tests", () => {
  test("Initial title is present", async () => {
    renderForm();
    const textbox = screen.queryByRole("textbox");
    const title = screen.queryByText("Old name");
    expect(textbox).not.toBeInTheDocument();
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
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  test("Escape shows title again", async () => {
    const { onSubmit } = renderForm();

    await userEvent.click(screen.getByText("Old name"));
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.keyboard("{Escape}");
    expect(screen.getByText("Old name")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });
});

function renderForm() {
  const onSubmit = vi.fn();
  render(<EditableTitle title="Old name" onSubmit={onSubmit} />);
  return { onSubmit };
}
