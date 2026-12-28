import type { Meta, StoryObj } from "@storybook/react-vite";
import CardElement from "../card/CardElement";

import { InsideColumn } from "./decorators.tsx";
import { fakeCard } from "./mockData";
import { QueryClient } from "@tanstack/react-query";
import { createStoryQueryClient } from "./queryClient.tsx";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
});

const meta = {
  component: CardElement,
  title: "Display card",
  args: {
    card: fakeCard,
    boardId: "board-id",
    index: 1,
  },
  decorators: [InsideColumn, createStoryQueryClient(queryClient)],
} satisfies Meta<typeof CardElement>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultCard: Story = {};

export const LongText: Story = {
  args: {
    card: {
      ...fakeCard,
      title: "Long text to see how it looks like on the card view",
    },
  },
};

export const DeleteConfirmOpened: Story = {
  play: async ({ canvas, userEvent }) => {
    const deleteButton = await canvas.findByLabelText("Delete card");
    await userEvent.click(deleteButton);
  },
};

export const EditOpened: Story = {
  play: async ({ canvas, userEvent }) => {
    const editButton = await canvas.getByRole("button", {
      name: fakeCard.title,
    });
    await userEvent.click(editButton);
  },
};
