import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import CardModal from "../card/CardModal";
import { fakeCard } from "./mockData";

export const actionsData = {
  onClose: fn(),
  onSubmit: fn(),
};

const meta = {
  component: CardModal,
  title: "CardModal",
  excludeStories: /.*Data$/,
  args: {
    ...actionsData,
    card: fakeCard,
  },
} satisfies Meta<typeof CardModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: {
    card: { ...fakeCard, description: null, due_date: null },
  },
};

export const LongDescription: Story = {
  args: {
    card: { ...fakeCard, description: "Very long description. ".repeat(40) },
  },
};

export const Overdue: Story = {
  args: {
    card: { ...fakeCard, due_date: "2026-12-01" },
  },
};
