import type { Meta, StoryObj } from "@storybook/react-vite";
import CardElement from "../card/CardElement";
import { mocked, userEvent } from "storybook/test";
import { editCard } from "../api/cards";
import { deleteCard } from "../api/cards";
import { InsideColumn, WithQueryClient } from "./decorators.tsx";
import { fakeCard } from "./mockData";

const meta = {
  component: CardElement,
  title: "Display card",
  args: {
    card: fakeCard,
    boardId: "board-id",
    index: 1,
  },
  beforeEach: () => {
    mocked(editCard).mockReset();
    mocked(deleteCard).mockReset();
  },
  decorators: [InsideColumn, WithQueryClient],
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

export const DeleteCard: Story = {
  play: async ({ canvas }) => {
    const deleteButton = await canvas.findByLabelText("Delete card");
    const user = userEvent.setup();
    await user.click(deleteButton);
  },
};

export const EditCard: Story = {
  play: async ({ canvas }) => {
    const deleteButton = await canvas.findByText("to learn react");
    const user = userEvent.setup();
    await user.click(deleteButton);
  },
};
