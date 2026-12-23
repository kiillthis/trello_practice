import ConfirmDialog from "../ui/ConfirmDialog";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn } from "storybook/test";

export const ActionsData = {
  onDelete: fn(),
  onClose: fn(),
};

const meta = {
  component: ConfirmDialog,
  title: "ConfirmDialog",
  excludeStories: /.*Data$/,
  args: {
    ...ActionsData,
    text: "Are you sure to remove a card?",
  },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CardState: Story = {};

export const LongText: Story = {
  args: {
    ...ActionsData,
    text: "Are you sure to remove a card? Otherwise, you won't be able to restore and just loose it",
  },
};
