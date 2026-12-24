import AddComponent from "../ui/AddComponent";
import type { Meta, StoryObj } from "@storybook/react-vite";
import columnStyles from "../column/ColumnElement.module.css";
import addCardStyles from "../card/AddCard.module.css";
import boardTabsStyles from "../board/BoardTabs.module.css";
import addBoardStyles from "../board/AddBoard.module.css";

import { fn } from "storybook/test";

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
  decorators: [
    (Story) => (
      <div
        className={columnStyles.columnElement}
        style={{ width: "var(--column-width)" }}
      >
        <Story />
      </div>
    ),
  ],
};

export const OpenedAddCard: Story = {
  decorators: [
    (Story) => (
      <div
        className={columnStyles.columnElement}
        style={{ width: "var(--column-width)" }}
      >
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add card" }));
  },
};

export const DefaultColumn: Story = {
  decorators: [
    (Story) => (
      <div className={boardTabsStyles.boardTabs}>
        <Story />
      </div>
    ),
  ],
  args: {
    ...ActionsData,
    className: addBoardStyles.addBoard,
    saveEntityText: "Save board",
    addEntityText: "Add board",
  },
};

export const OpenedAddColumn: Story = {
  decorators: [
    (Story) => (
      <div className={boardTabsStyles.boardTabs}>
        <Story />
      </div>
    ),
  ],
  args: {
    ...ActionsData,
    className: addBoardStyles.addBoard,
    saveEntityText: "Save board",
    addEntityText: "Add board",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add board" }));
  },
};
