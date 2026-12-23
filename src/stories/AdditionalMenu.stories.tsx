import type { Meta } from "@storybook/react-vite";

import AdditionalMenu from "../ui/AdditionalMenu";
import { fn } from "storybook/test";

export const ActionsData = {
  onSubmit: fn(),
  text: "Delete card",
  ariaLabel: "Delete card",
};

const meta = {
  component: AdditionalMenu,
  title: "Additional menu",
  args: {
    ...ActionsData,
  },
} satisfies Meta<typeof AdditionalMenu>;

export default meta;
