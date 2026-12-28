import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createStoryQueryClient,
  withQueryClient,
  withRouter,
} from "./providers";
import { fakeBoards } from "./mockData";
import BoardTabs from "../board/BoardTabs";
import type { Board } from "../board/types";

const queryClient = createStoryQueryClient();

const meta = {
  component: BoardTabs,
  title: "BoardTabs",
  args: {
    boards: fakeBoards(3),
  },
  decorators: [withQueryClient(queryClient), withRouter("/boards/board-2")],
} satisfies Meta<typeof BoardTabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RenameBoardTab: Story = {
  play: async ({ canvas, userEvent }) => {
    const editButton = await canvas.findByText("board-1");
    await userEvent.dblClick(editButton);
  },
};

export const MultipleTabs: Story = {
  args: {
    boards: fakeBoards(10),
  },
};

export const TabWithLongName: Story = {
  args: {
    boards: fakeBoards(4).map((b, i) =>
      i === 2
        ? {
            ...b,
            title: "Quite long name to check how it looks like on the panel",
          }
        : b,
    ),
  },
};
