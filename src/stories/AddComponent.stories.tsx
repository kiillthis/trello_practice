import AddComponent from "../ui/AddComponent";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn } from "storybook/test";

export const ActionsData = {
  onSubmit: fn(),
};

const meta = {
  component: AddComponent,
  title: "Add card button",
  excludeStories: /.*Data$/,
  args: {
    ...ActionsData,
    className: "style",
    saveEntityText: "Save card",
    addEntityText: "Add card",
  },
} satisfies Meta<typeof AddComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
