import EditableTitle from "../ui/EditableTitle";
import type { Meta, StoryObj } from "@storybook/react-vite";
import cardElementStyles from "../card/CardElement.module.css";
import columnStyles from "../column/ColumnElement.module.css";

import { fn } from "storybook/test";

export const ActionsData = {
  onSubmit: fn(),
};

const meta = {
  component: EditableTitle,
  title: "Editable form",
  excludeStories: /.*Data$/,
  args: {
    ...ActionsData,
    title: "My title",
  },
} satisfies Meta<typeof EditableTitle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultCard: Story = {
  decorators: [
    (Story) => (
      <div
        className={columnStyles.columnElement}
        style={{ width: "var(--column-width)" }}
      >
        <div className={cardElementStyles.card}>
          <Story />
        </div>
      </div>
    ),
  ],
};

export const LongTextCard: Story = {
  decorators: [
    (Story) => (
      <div
        className={columnStyles.columnElement}
        style={{ width: "var(--column-width)" }}
      >
        <div className={cardElementStyles.card}>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    ...ActionsData,
    title:
      "We added this title just to see if it overlaps with other element and how it handles it",
  },
};

export const DefaultBoard: Story = {};

export const LongTextBoard: Story = {
  args: {
    ...ActionsData,
    title:
      "We added this title just to see if it overlaps with other element and how it handles it",
  },
};
