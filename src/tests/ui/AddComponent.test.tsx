import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import AddComponent from "../../ui/AddComponent";

describe("AddComponent tests", () => {
  test("Click opens a form", async () => {
    const { openBtn } = renderForm();
    let input = screen.queryByRole("textbox");
    let saveBtn = screen.queryByRole("button", {
      name: "Save text",
    });

    expect(input).not.toBeInTheDocument();
    expect(saveBtn).not.toBeInTheDocument();

    await userEvent.click(openBtn);

    input = screen.getByRole("textbox");
    saveBtn = screen.getByRole("button", {
      name: "Save text",
    });

    expect(input).toBeInTheDocument();
    expect(saveBtn).toBeInTheDocument();
  });

  test("Enter sends request with trim", async () => {
    const { openBtn, onSubmit } = renderForm();

    await userEvent.click(openBtn);

    const input = screen.getByRole("textbox");

    await userEvent.type(input, "  New title  {Enter}");
    expect(onSubmit).toHaveBeenCalledWith("New title");

    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  test("Empty field is not sent", async () => {
    const { openBtn, onSubmit } = renderForm();

    await userEvent.click(openBtn);

    const input = screen.getByRole("textbox");

    await userEvent.type(input, "    {Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("Escape closes the form", async () => {
    const { openBtn, onSubmit } = renderForm();
    await userEvent.click(openBtn);

    await userEvent.keyboard("{Escape}");

    const input = screen.queryByRole("textbox");
    const saveBtn = screen.queryByRole("button", {
      name: "Save text",
    });

    expect(input).not.toBeInTheDocument();
    expect(saveBtn).not.toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("Clicking outside closes the form", async () => {
    const { openBtn } = renderForm();
    await userEvent.click(openBtn);
    expect(screen.getByRole("textbox")).toHaveFocus();

    await userEvent.click(document.body);

    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });
});

function renderForm() {
  const onSubmit = vi.fn();
  render(
    <AddComponent
      className="className"
      saveEntityText="Save text"
      addEntityText="Add text"
      onSubmit={onSubmit}
    />,
  );
  const openBtn = screen.getByRole("button", {
    name: "Add text",
  });
  return { openBtn, onSubmit };
}
