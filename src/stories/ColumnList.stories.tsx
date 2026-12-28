import type { Meta, StoryObj } from "@storybook/react-vite";
import { InsideBoardPage, InsideColumnList } from "./decorators";
import { createStoryQueryClient, withQueryClient } from "./queryClient";
import { fakeCard, fakeColumn } from "./mockData";
import ColumnList from "../column/ColumnList";

const queryClient = createStoryQueryClient();

const meta = {
  component: ColumnList,
  title: "ColumnList",
  excludeStories: /.*Data$/,
  args: {
    columns: [
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
    ],
    boardId: "board-id",
  },
  decorators: [InsideBoardPage, withQueryClient(queryClient)],
} satisfies Meta<typeof ColumnList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EmptyColumnList: Story = {
  args: {
    columns: [],
  },
};

export const FullColumnList: Story = {
  args: {
    columns: [
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
      fakeColumn([fakeCard, fakeCard]),
    ],
  },
};
