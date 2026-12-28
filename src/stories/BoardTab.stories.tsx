import type { Meta, StoryObj } from "@storybook/react-vite";
import BoardTab from "../board/BoardTab";
import { InsideBoardTabs, InsideColumn } from "./decorators";
import {
  createStoryQueryClient,
  withQueryClient,
  withRouter,
} from "./providers";
import { fakeBoard } from "./mockData";
import BoardTabs from "../board/BoardTabs";

const queryClient = createStoryQueryClient();

const meta = {
  component: BoardTabs,
  title: "BoardTabs",
  args: {
    boards: [fakeBoard("board-1"), fakeBoard("board-2"), fakeBoard("board-3")],
  },
  decorators: [
    InsideBoardTabs,
    withQueryClient(queryClient),
    withRouter("/boards/board-2"),
  ],
} satisfies Meta<typeof BoardTabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RenameBoardTab: Story = {
  play: async ({ canvas, userEvent }) => {
    const editButton = await canvas.getAllByText("boardName")[1];
    await userEvent.dblClick(editButton);
  },
};

export const MultipleTabs: Story = {
  args: {
    boards: [
      fakeBoard("board-1"),
      fakeBoard("board-2"),
      fakeBoard("board-3"),
      fakeBoard("board-4"),
      fakeBoard("board-5"),
      fakeBoard("board-6"),
      fakeBoard("board-7"),
      fakeBoard("board-8"),
      fakeBoard("board-9"),
      fakeBoard("board-10"),
      fakeBoard("board-11"),
    ],
  },
};

export const TabWithLongName: Story = {
  args: {
    boards: [
      fakeBoard("board-1"),
      {
        ...fakeBoard("board-2"),
        title: "Quite long name to check how it looks like on the panel",
      },
      fakeBoard("board-3"),
    ],
  },
};
