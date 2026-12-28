import type { Meta, StoryObj } from "@storybook/react-vite";
import AddCard from "../card/AddCard";
import { InsideColumn } from "./decorators";
import { createStoryQueryClient, withQueryClient } from "./queryClient";

const queryClient = createStoryQueryClient();

const meta = {
  component: AddCard,
  title: "AddCard",
  excludeStories: /.*Data$/,
  args: {
    columnId: "columnId",
    newPosition: 0,
    boardId: "board-id",
  },
  decorators: [InsideColumn, withQueryClient(queryClient)],
} satisfies Meta<typeof AddCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OpenedForm: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add card" }));
  },
};
