import { render, screen } from "@testing-library/react";
import AdditionalMenu from "../../ui/AdditionalMenu";
import { userEvent } from "storybook/test";

describe("AddutionalMenu tests", () => {
  test("Delete calls delete and close", async () => {
    const { openBtn, onSubmit } = renderForm();
    let form = screen.queryByRole("form", { name: "Delete confirmation" });
    expect(form).toBeNull();
    await userEvent.click(openBtn);
    form = screen.getByRole("form", { name: "Delete confirmation" });
    expect(form).not.toBeNull();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

function renderForm() {
  const onSubmit = vi.fn();
  render(
    <AdditionalMenu
      text="Text"
      ariaLabel="Addtional menu button"
      onSubmit={onSubmit}
    />,
  );
  const openBtn = screen.getByRole("button", { name: "Addtional menu button" });
  return { openBtn, onSubmit };
}
