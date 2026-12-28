import type { Decorator } from "@storybook/react-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router";

export function createStoryQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

export function withQueryClient(client: QueryClient): Decorator {
  return (Story) => (
    <QueryClientProvider client={client}>
      <Story />
    </QueryClientProvider>
  );
}

export function withRouter(currentUrl: string): Decorator {
  return (Story) => (
    <MemoryRouter initialEntries={[currentUrl]}>
      <Story />
    </MemoryRouter>
  );
}
