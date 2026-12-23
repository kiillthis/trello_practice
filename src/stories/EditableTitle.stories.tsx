import EditableTitle from "../ui/EditableTitle";
import type { Meta } from "@storybook/react-vite";

import { fn } from "storybook/test";

export const ActionsData = {
  onSubmit: fn(),
};

const meta = {
  component: EditableTitle,
  title: "Editable form",
  args: {
    ...ActionsData,
    title: "My title",
  },
} satisfies Meta<typeof EditableTitle>;

export default meta;
