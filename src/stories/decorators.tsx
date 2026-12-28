import type { Decorator } from "@storybook/react-vite";
import columnStyles from "../column/ColumnElement.module.css";
import cardElementStyles from "../card/CardElement.module.css";
import addColumnListStyles from "../column/ColumnList.module.css";
import addBoardStyles from "../board/BoardPage.module.css";
import boardTabsStyles from "../board/BoardTabs.module.css";

export const InsideColumn: Decorator = (Story) => {
  return (
    <div
      className={columnStyles.columnElement}
      style={{ width: "var(--column-width)" }}
    >
      <Story />
    </div>
  );
};

export const InsideCard: Decorator = (Story) => {
  return (
    <div
      className={columnStyles.columnElement}
      style={{ width: "var(--column-width)" }}
    >
      <div className={cardElementStyles.card}>
        <p>Task name</p>
        <Story />
      </div>
    </div>
  );
};

export const InsideColumnHeader: Decorator = (Story) => {
  return (
    <div
      className={columnStyles.columnElement}
      style={{ width: "var(--column-width)" }}
    >
      <div className={columnStyles.columnElementHeader}>
        <Story />
      </div>
    </div>
  );
};

export const InsideBoardTabs: Decorator = (Story) => {
  return (
    <div className={boardTabsStyles.boardTabs}>
      <Story />
    </div>
  );
};

export const InsideColumnList: Decorator = (Story) => {
  return (
    <div className={addColumnListStyles.columnList}>
      <Story />
    </div>
  );
};

export const InsideBoardPage: Decorator = (Story) => {
  return (
    <div className={addBoardStyles.boardPage}>
      <Story />
    </div>
  );
};
