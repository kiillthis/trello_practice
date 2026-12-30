import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import TitleForm from "../../../ui/TitleForm";

describe("TitleForm tests", () => {
  test("Submits trimmed title on Enter", async () => {
    const { input, onSubmit, onClose } = renderForm();
    await userEvent.clear(input);
    await userEvent.type(input, "  New title  {Enter}");

    expect(onSubmit).toHaveBeenCalledWith("New title");
    expect(onClose).toHaveBeenCalled();
  });

  test("Does not submit on Escape", async () => {
    const { input, onSubmit, onClose } = renderForm();
    await userEvent.clear(input);
    await userEvent.type(input, "  New title  {Escape}");

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("does not submit empty title", async () => {
    const { input, onSubmit, onClose } = renderForm();
    await userEvent.clear(input);
    await userEvent.type(input, "  {Enter}");

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("Does not submit on the same title", async () => {
    const { input, onSubmit, onClose } = renderForm();
    await userEvent.clear(input);
    await userEvent.type(input, "Old name{Enter}");

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("Has initial value", () => {
    const { input } = renderForm();
    expect(input).toHaveValue("Old name");
  });
});
function renderForm() {
  const onSubmit = vi.fn();
  const onClose = vi.fn();
  render(
    <TitleForm initialValue="Old name" onSubmit={onSubmit} onClose={onClose} />,
  );
  const input = screen.getByRole("textbox");
  return { input, onSubmit, onClose };
}
