import AddComponent from "../ui/AddComponent";
import type { Meta } from "@storybook/react-vite";

import { fn } from "storybook/test";

export const ActionsData = {
  onSubmit: fn(),
};

const meta = {
  component: AddComponent,
  title: "Add card button",
  args: {
    ...ActionsData,
    className: "styleName",
    saveEntityText: "Save card",
    addEntityText: "Add card",
  },
} satisfies Meta<typeof AddComponent>;

export default meta;
