import type { Meta, StoryObj } from "@storybook/react-vite";
import ColumnElement from "../column/ColumnElement";
import { InsideColumnList } from "./decorators";
import { createStoryQueryClient, withQueryClient } from "./queryClient";
import { fakeCard, fakeColumn } from "./mockData";

const queryClient = createStoryQueryClient();

const meta = {
  component: ColumnElement,
  title: "Display column",
  args: {
    column: fakeColumn([fakeCard, fakeCard]),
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
    column: fakeColumn([]),
  },
};

export const FullColumn: Story = {
  args: {
    column: fakeColumn([
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
      fakeCard,
    ]),
  },
};
