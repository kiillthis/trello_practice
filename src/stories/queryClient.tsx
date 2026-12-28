import type { Decorator } from "@storybook/react-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export function createStoryQueryClient(client: QueryClient): Decorator {
  return (Story) => (
    <QueryClientProvider client={client}>
      <Story />
    </QueryClientProvider>
  );
}
