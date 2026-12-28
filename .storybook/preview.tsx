/// <reference types="vite/client" />
import "../src/index.css";
import { definePreview } from "@storybook/react-vite";
import { sb } from "storybook/test";

sb.mock(import("../src/api/cards.ts"));

export default definePreview({
  addons: [],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
