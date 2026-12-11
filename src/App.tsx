import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BoardLayout from "./board/BoardLayout";
import { BrowserRouter, Route, Routes } from "react-router";
import NotFound from "./layout/NotFound";
import Header from "./layout/Header";
import Footer from "./layout/Footer";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Header />
        <main>
          <Routes>
            <Route path="/boards/:boardId" element={<BoardLayout />} />
            <Route path="/boards" element={<BoardLayout />} />
            <Route path="/" element={<BoardLayout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
