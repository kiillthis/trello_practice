import { http, HttpResponse } from "msw";
import { fakeBoards, fakeCards, fakeColumns } from "../stories/mockData";
import type { Card } from "../card/types";

const cards: Card[] = fakeCards(3);
export const handlers = [
  http.get(`*/rest/v1/boards`, () => {
    return HttpResponse.json(fakeBoards(3));
  }),
  http.get(`*/rest/v1/columns`, () => {
    return HttpResponse.json(fakeColumns(3, 5));
  }),
  http.get(`*/rest/v1/cards`, () => {
    return HttpResponse.json(cards);
  }),
  http.post(`*/rest/v1/cards`, async ({ request }) => {
    const newCard: Card = (await request.json()) as Card;
    cards.push(newCard);
    return HttpResponse.json(cards, { status: 201 });
  }),
];
