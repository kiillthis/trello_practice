/// <reference types="vite/client" />
import "../src/index.css";
import { definePreview } from "@storybook/react-vite";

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
