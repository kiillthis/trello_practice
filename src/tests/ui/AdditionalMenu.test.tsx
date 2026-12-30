import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import AdditionalMenu from "../../ui/AdditionalMenu";

describe("AdditionalMenu tests", () => {
  test("Clicking the menu button opens the confirmation dialog", async () => {
    const { openBtn, onSubmit } = renderForm();
    let form = screen.queryByRole("form", { name: "Delete confirmation" });
    expect(form).not.toBeInTheDocument();
    await userEvent.click(openBtn);
    form = screen.getByRole("form", { name: "Delete confirmation" });
    expect(form).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("Delete calls submit and closes the modal window", async () => {
    const { openBtn, onSubmit } = renderForm();
    await userEvent.click(openBtn);
    const deleteBtn = screen.getByRole("button", { name: "Delete" });
    await userEvent.click(deleteBtn);
    expect(onSubmit).toHaveBeenCalledTimes(1);
    const form = screen.queryByRole("form", { name: "Delete confirmation" });
    expect(form).not.toBeInTheDocument();
  });

  test("Cancel closes the modal window", async () => {
    const { openBtn, onSubmit } = renderForm();
    await userEvent.click(openBtn);
    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    await userEvent.click(cancelBtn);
    expect(onSubmit).not.toHaveBeenCalled();
    const form = screen.queryByRole("form", { name: "Delete confirmation" });
    expect(form).not.toBeInTheDocument();
  });

  test("Text from props is passed and displayed", async () => {
    const { openBtn } = renderForm();
    await userEvent.click(openBtn);
    expect(screen.getByText("Text passed from props")).toBeInTheDocument();
  });
});

function renderForm() {
  const onSubmit = vi.fn();
  render(
    <AdditionalMenu
      text="Text passed from props"
      ariaLabel="Additional menu button"
      onSubmit={onSubmit}
    />,
  );
  const openBtn = screen.getByRole("button", {
    name: "Additional menu button",
  });
  return { openBtn, onSubmit };
}
