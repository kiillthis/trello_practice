import type { Meta, StoryObj } from "@storybook/react-vite";
import Spinner from "../ui/Spinner";
import type { ErrorMessage } from "react-hook-form";

const meta = {
  component: Spinner,
  title: "Loading spinner",
  excludeStories: /.*Data$/,
} satisfies Meta<typeof ErrorMessage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
