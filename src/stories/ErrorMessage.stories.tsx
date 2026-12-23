import type { Meta, StoryObj } from "@storybook/react-vite";
import ErrorMessage from "../ui/ErrorMessage";

const meta = {
  component: ErrorMessage,
  title: "Error message",
  excludeStories: /.*Data$/,
} satisfies Meta<typeof ErrorMessage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
