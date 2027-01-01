import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import server from "./mocks/server";

afterEach(() => {
  cleanup();
});

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterAll(() => {
  server.close();
});

afterEach(() => {
  server.resetHandlers();
});
