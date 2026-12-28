import type { Decorator } from "@storybook/react-vite";
import columnStyles from "../column/ColumnElement.module.css";
import cardElementStyles from "../card/CardElement.module.css";
import addColumnListStyles from "../column/ColumnList.module.css";
import boardTabsStyles from "../board/BoardTabs.module.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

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

export function withQueryClient(client: QueryClient): Decorator {
  return (Story) => (
    <QueryClientProvider client={client}>
      <Story />
    </QueryClientProvider>
  );
}
