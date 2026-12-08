import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BoardsList from "./board/BoardLayout";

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
      <BoardsList />
    </QueryClientProvider>
  );
}

export default App;
