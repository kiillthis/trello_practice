import type { Meta, StoryObj } from "@storybook/react-vite";
import Spinner from "../ui/Spinner";

const meta = {
  component: Spinner,
  title: "Loading spinner",
  excludeStories: /.*Data$/,
} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
