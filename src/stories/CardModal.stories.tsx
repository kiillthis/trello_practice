import type { Meta } from "@storybook/react-vite";

import CardModal from "../card/CardModal";
import { fn } from "storybook/test";

export const ActionsData = {
  onClose: fn(),
  onSubmit: fn(),
  card: Card,
};

const meta = {
  component: CardModal,
  title: "Card editing menu",
  args: {
    ...ActionsData,
  },
} satisfies Meta<typeof CardModal>;

export default meta;
