import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import ConfirmDialog from "../../ui/ConfirmDialog";

describe("ConfirmDialog tests", () => {
  test("Delete calls delete and close", async () => {
    const { deleteBtn, onSubmit, onClose } = renderForm();
    await userEvent.click(deleteBtn);
    expect(onSubmit).toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("Cancel calls close", async () => {
    const { closeBtn, onSubmit, onClose } = renderForm();
    await userEvent.click(closeBtn);
    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("Escape calls close", async () => {
    const { onSubmit, onClose } = renderForm();
    await userEvent.keyboard("{Escape}");
    expect(onSubmit).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalled();
  });

  test("Click outside the form closes the dialog", async () => {
    const { onSubmit, onClose } = renderForm();
    const form = screen.getByRole("form", { name: "Delete confirmation" });

    await userEvent.click(form.parentElement!);

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("Click on the form does not close the dialog", async () => {
    const { onClose } = renderForm();
    const form = screen.getByRole("form", { name: "Delete confirmation" });

    await userEvent.click(form);

    expect(onClose).not.toHaveBeenCalled();
  });
});

function renderForm() {
  const onSubmit = vi.fn();
  const onClose = vi.fn();
  render(
    <ConfirmDialog
      text="Confirmation text"
      onDelete={onSubmit}
      onClose={onClose}
    />,
  );
  const deleteBtn = screen.getByText("Delete");
  const closeBtn = screen.getByText("Cancel");
  return { deleteBtn, closeBtn, onSubmit, onClose };
}
