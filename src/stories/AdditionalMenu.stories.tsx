import type { Meta, StoryObj } from "@storybook/react-vite";
import cardElementStyles from "../card/CardElement.module.css";
import columnStyles from "../column/ColumnElement.module.css";

import AdditionalMenu from "../ui/AdditionalMenu";
import { fn } from "storybook/test";

export const ActionsData = {
  onSubmit: fn(),
  text: "Delete card",
  ariaLabel: "Delete card",
};

const meta = {
  component: AdditionalMenu,
  title: "Additional menu",
  excludeStories: /.*Data$/,
  decorators: [
    (Story) => (
      <div
        className={columnStyles.columnElement}
        style={{ width: "var(--column-width)" }}
      >
        <div className={cardElementStyles.card}>
          <p>Task name</p>
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    ...ActionsData,
  },
} satisfies Meta<typeof AdditionalMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongText: Story = {
  args: {
    ...ActionsData,
    text: "We added this title just to see if it overlap with other element and how it handles it",
  },
};
