import EditableTitle from "../ui/EditableTitle";
import type { Meta, StoryObj } from "@storybook/react-vite";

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

export const Default: Story = {};

export const LongText: Story = {
  args: {
    ...ActionsData,
    title:
      "We added this title just to see if it overlap with other element and how it handles it",
  },
};
