import type { Meta, StoryObj } from "@storybook/react-vite";
import CardElement from "../card/CardElement";
import type { Card } from "../card/types";
import { mocked } from "storybook/test";
import { editCard } from "../api/cards.ts";
import { deleteCard } from "../api/cards.ts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const cardFake: Card = {
  id: "id",
  title: "to learn react",
  description: null,
  due_date: null,
  position: 0,
  created_at: "date_created",
  updated_at: "date_updated",
  column_id: "column_id",
};

const meta = {
  component: CardElement,
  title: "Display card",
  args: {
    card: cardFake,
    boardId: "board-id",
    index: 1,
  },
  beforeEach: () => {
    mocked(editCard).mockReset();
    mocked(deleteCard).mockReset();
  },
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>{Story()}</QueryClientProvider>
    ),
  ],
} satisfies Meta<typeof CardElement>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultCard: Story = {};
