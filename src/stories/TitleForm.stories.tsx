import TitleForm from "../ui/TitleForm";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import columnStyles from "../column/ColumnElement.module.css";

export const ActionsData = {
  onSubmit: fn(),
  onClose: fn(),
};

const meta = {
  component: TitleForm,
  title: "Title form",
  excludeStories: /.*Data$/,
  decorators: [
    (Story) => (
      <div
        className={columnStyles.columnElement}
        style={{ width: "var(--column-width)" }}
      >
        <div className={columnStyles.columnElementHeader}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    ...ActionsData,
    initialValue: "My title",
  },
} satisfies Meta<typeof TitleForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    initialValue: "Just simple title",
  },
};

export const EmptyText: Story = {
  args: {
    initialValue: "",
  },
};

export const LongText: Story = {
  args: {
    initialValue: "Quite long text to see how it looks like on the page",
  },
};
