import type { Meta, StoryObj } from "@storybook/react-vite";
import ColumnElement from "../column/ColumnElement";
import { InsideColumnList } from "./decorators";
import { createStoryQueryClient, withQueryClient } from "./queryClient";
import { fakeCards, fakeColumn, fakeColumns } from "./mockData";

const queryClient = createStoryQueryClient();

const meta = {
  component: ColumnElement,
  title: "Display column",
  args: {
    column: fakeColumn(2, 3),
    boardId: "board-id",
    index: 1,
  },
  decorators: [InsideColumnList, withQueryClient(queryClient)],
} satisfies Meta<typeof ColumnElement>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EmptyColumn: Story = {
  args: {
    column: fakeColumn(1, 0),
  },
};

export const FullColumn: Story = {
  args: {
    column: fakeColumn(1, 15),
  },
};
