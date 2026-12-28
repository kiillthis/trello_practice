import type { Meta, StoryObj } from "@storybook/react-vite";
import { InsideBoardPage } from "./decorators";
import { createStoryQueryClient, withQueryClient } from "./queryClient";
import { fakeColumns } from "./mockData";
import ColumnList from "../column/ColumnList";

const queryClient = createStoryQueryClient();

const meta = {
  component: ColumnList,
  title: "ColumnList",
  args: {
    columns: fakeColumns(3, 5),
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
    columns: fakeColumns(10, 3),
  },
};
