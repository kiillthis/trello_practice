import { Route, Routes } from "react-router";
import Header from "./layout/Header";
import BoardLayout from "./board/BoardLayout";
import NotFound from "./layout/NotFound";

function AppRoutes() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/boards/:boardId" element={<BoardLayout />} />
          <Route path="/boards" element={<BoardLayout />} />
          <Route path="/" element={<BoardLayout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default AppRoutes;
