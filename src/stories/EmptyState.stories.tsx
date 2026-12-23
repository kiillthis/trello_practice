import type { Meta, StoryObj } from "@storybook/react-vite";
import EmptyState from "../ui/EmptyState";

const meta = {
  component: EmptyState,
  title: "Empty state",
  excludeStories: /.*Data$/,
  args: {
    title: "My title",
  },
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
