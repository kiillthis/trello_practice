import type { Meta, StoryObj } from "@storybook/react-vite";
import CardList from "../card/CardList";
import { InsideColumn } from "./decorators";
import { createStoryQueryClient, withQueryClient } from "./queryClient";
import { fakeCards } from "./mockData";

const queryClient = createStoryQueryClient();

const meta = {
  component: CardList,
  title: "CardList",
  args: {
    cardList: fakeCards(3, "column_id"),
    boardId: "board-id",
  },
  decorators: [InsideColumn, withQueryClient(queryClient)],
} satisfies Meta<typeof CardList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EmptyList: Story = {
  args: {
    cardList: [],
  },
};

export const FullList: Story = {
  args: {
    cardList: fakeCards(10, "columnd_id"),
  },
};
