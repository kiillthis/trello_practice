import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import ConfirmDialog from "../../ui/ConfirmDialog";

describe("ConfirmDialog tests", () => {
  test("Delete calls delete and close", async () => {
    const { deleteBtn, onDelete, onClose } = renderForm();
    await userEvent.click(deleteBtn);
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("Cancel calls close", async () => {
    const { closeBtn, onDelete, onClose } = renderForm();
    await userEvent.click(closeBtn);
    expect(onDelete).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("Escape calls close", async () => {
    const { onDelete, onClose } = renderForm();
    await userEvent.keyboard("{Escape}");
    expect(onDelete).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("Click outside the form closes the dialog", async () => {
    const { onDelete, onClose } = renderForm();
    const form = screen.getByRole("form", { name: "Delete confirmation" });

    await userEvent.click(form.parentElement!);

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onDelete).not.toHaveBeenCalled();
  });

  test("Click on the form does not close the dialog", async () => {
    const { onClose } = renderForm();
    const form = screen.getByRole("form", { name: "Delete confirmation" });

    await userEvent.click(form);

    expect(onClose).not.toHaveBeenCalled();
  });
});

function renderForm() {
  const onDelete = vi.fn();
  const onClose = vi.fn();
  render(
    <ConfirmDialog
      text="Confirmation text"
      onDelete={onDelete}
      onClose={onClose}
    />,
  );
  const deleteBtn = screen.getByRole("button", { name: "Delete" });
  const closeBtn = screen.getByRole("button", { name: "Cancel" });
  return { deleteBtn, closeBtn, onDelete, onClose };
}
