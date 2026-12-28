import type { Meta, StoryObj } from "@storybook/react-vite";
import AddColumn from "../column/AddColumn";
import { InsideBoardTabs } from "./decorators";
import { createStoryQueryClient, withQueryClient } from "./queryClient";

const queryClient = createStoryQueryClient();

const meta = {
  component: AddColumn,
  title: "AddColumn",
  excludeStories: /.*Data$/,
  args: {
    newPosition: 0,
    boardId: "board-id",
  },
  decorators: [InsideBoardTabs, withQueryClient(queryClient)],
} satisfies Meta<typeof AddColumn>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OpenedForm: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add column" }));
  },
};
