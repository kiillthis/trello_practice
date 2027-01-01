import { http, HttpResponse } from "msw";
import { fakeBoards, fakeColumns } from "../stories/mockData";

const handlers = [
  http.get("/boards?select=*&order=created_at.asc", () => {
    return HttpResponse.json(fakeBoards(3));
  }),
  http.get(
    "columns?select=*%2Ccards%28*%29&board_id=eq.22222222-2222-2222-2222-222222222222&order=position.asc&cards.order=position.asc",
    () => {
      return HttpResponse.json(fakeColumns(3, 5));
    },
  ),
];

export default handlers;
