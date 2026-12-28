import type { Meta, StoryObj } from "@storybook/react-vite";
import CardList from "../card/CardList";
import { InsideColumn } from "./decorators";
import { createStoryQueryClient, withQueryClient } from "./queryClient";
import { fakeCard } from "./mockData";

const queryClient = createStoryQueryClient();

const meta = {
  component: CardList,
  title: "CardList",
  excludeStories: /.*Data$/,
  args: {
    cardList: [fakeCard],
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
    cardList: [
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
    ],
  },
};
