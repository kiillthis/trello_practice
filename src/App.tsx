import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BoardLayout from "./board/BoardLayout";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <h1>Hello</h1>
      <BoardLayout />
    </QueryClientProvider>
  );
}

export default App;
