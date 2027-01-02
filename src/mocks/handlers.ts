import { http, HttpResponse } from "msw";
import { fakeBoards, fakeCards, fakeColumns } from "../stories/mockData";

export const handlers = [
  http.get(`*/rest/v1/boards`, () => {
    return HttpResponse.json(fakeBoards(3));
  }),
  http.get(`*/rest/v1/columns`, () => {
    return HttpResponse.json(fakeColumns(3, 5));
  }),
  http.get(`*/rest/v1/cards`, () => {
    return HttpResponse.json(fakeCards(3));
  }),
];
