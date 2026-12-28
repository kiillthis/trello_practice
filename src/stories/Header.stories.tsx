import type { Meta, StoryObj } from "@storybook/react-vite";
import Header from "../layout/Header";

const meta = {
  component: Header,
  title: "Header",
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
