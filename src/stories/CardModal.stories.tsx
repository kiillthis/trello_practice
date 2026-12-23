import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import CardModal from "../card/CardModal";
import type { Card } from "../card/types";

export const cardData: Card = {
  id: "card-1",
  title: "Prepare interview answers",
  description: "Go through the React block of the matrix",
  due_date: "2026-12-30",
  position: 1,
  created_at: "2026-12-01T10:00:00Z",
  updated_at: "2026-12-01T10:00:00Z",
  column_id: "column-1",
};

export const actionsData = {
  onClose: fn(),
  onSubmit: fn(),
};

const meta = {
  component: CardModal,
  title: "Card/CardModal",
  excludeStories: /.*Data$/,
  args: {
    ...actionsData,
    card: cardData,
  },
} satisfies Meta<typeof CardModal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: {
    card: { ...cardData, description: null, due_date: null },
  },
};

export const LongDescription: Story = {
  args: {
    card: { ...cardData, description: "Very long description. ".repeat(40) },
  },
};

export const Overdue: Story = {
  args: {
    card: { ...cardData, due_date: "2026-12-01" },
  },
};
