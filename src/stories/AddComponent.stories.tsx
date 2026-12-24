import AddComponent from "../ui/AddComponent";
import type { Meta, StoryObj } from "@storybook/react-vite";
import addCardStyles from "../card/AddCard.module.css";
import addBoardStyles from "../board/AddBoard.module.css";
import addColumnStyles from "../column/AddColumn.module.css";

import { fn } from "storybook/test";
import { InsideBoardTabs, InsideColumn, InsideColumnList } from "./decorators";

export const ActionsData = {
  onSubmit: fn(),
};

const meta = {
  component: AddComponent,
  title: "Add component button",
  excludeStories: /.*Data$/,
  args: {
    ...ActionsData,
    className: addCardStyles.addCard,
    saveEntityText: "Save card",
    addEntityText: "Add card",
  },
} satisfies Meta<typeof AddComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DefaultCard: Story = {
  decorators: [InsideColumn],
};

export const OpenedAddCard: Story = {
  decorators: [InsideColumn],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add card" }));
  },
};

export const DefaultBoardAddTab: Story = {
  decorators: [InsideBoardTabs],
  args: {
    className: addBoardStyles.addBoard,
    saveEntityText: "Save board",
    addEntityText: "Add board",
  },
};

export const OpenedBoardAddTab: Story = {
  decorators: [InsideBoardTabs],
  args: {
    className: addBoardStyles.addBoard,
    saveEntityText: "Save board",
    addEntityText: "Add board",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add board" }));
  },
};

export const DefaultAddColumn: Story = {
  args: {
    className: addColumnStyles.addColumn,
    saveEntityText: "Save column",
    addEntityText: "Add column",
  },
  decorators: [InsideColumnList],
};

export const OpenedAddColumn: Story = {
  args: {
    className: addColumnStyles.addColumn,
    saveEntityText: "Save column",
    addEntityText: "Add column",
  },
  decorators: [InsideColumnList],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add column" }));
  },
};
