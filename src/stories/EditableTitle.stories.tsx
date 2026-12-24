import EditableTitle from "../ui/EditableTitle";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn } from "storybook/test";
import { InsideColumnHeader } from "./decorators";

export const ActionsData = {
  onSubmit: fn(),
};

const meta = {
  component: EditableTitle,
  title: "Editable form",
  excludeStories: /.*Data$/,
  decorators: [InsideColumnHeader],
  args: {
    ...ActionsData,
    title: "My title",
  },
} satisfies Meta<typeof EditableTitle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultColumnName: Story = {};

export const LongColumnName: Story = {
  args: {
    title:
      "We added this title just to see if it overlaps with other element and how it handles it",
  },
};
