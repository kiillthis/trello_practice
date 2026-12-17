import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import TitleForm from "../ui/TitleForm";

describe("Form tests", () => {
  test("Submits trimmed title on Enter", async () => {
    const onSubmit = vi.fn();
    const onClose = vi.fn();
    render(
      <TitleForm
        initialValue="Old name"
        onSubmit={onSubmit}
        onClose={onClose}
      />,
    );
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.type(input, "  New title  {Enter}");

    expect(onSubmit).toHaveBeenCalledWith("New title");
    expect(onClose).toHaveBeenCalled();
  });

  test("Click escape", async () => {
    const onSubmit = vi.fn();
    const onClose = vi.fn();

    render(
      <TitleForm
        initialValue="Old name"
        onSubmit={onSubmit}
        onClose={onClose}
      />,
    );
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.type(input, "  New title  {Escape}");

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("Puts empty string", async () => {
    const onSubmit = vi.fn();
    const onClose = vi.fn();

    render(
      <TitleForm
        initialValue="Old name"
        onSubmit={onSubmit}
        onClose={onClose}
      />,
    );
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.type(input, "  {Enter}");

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("Puts the same name", async () => {
    const onSubmit = vi.fn();
    const onClose = vi.fn();

    render(
      <TitleForm
        initialValue="Old name"
        onSubmit={onSubmit}
        onClose={onClose}
      />,
    );
    const input = screen.getByRole("textbox");
    await userEvent.clear(input);
    await userEvent.type(input, "Old name{Enter}");

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
    expect(input).toHaveValue("Old name");
  });

  test("Has initial value", async () => {
    const onSubmit = vi.fn();
    const onClose = vi.fn();

    render(
      <TitleForm
        initialValue="Old name"
        onSubmit={onSubmit}
        onClose={onClose}
      />,
    );
    const input = screen.getByRole("textbox");

    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
    expect(input).toHaveValue("Old name");
  });
});
