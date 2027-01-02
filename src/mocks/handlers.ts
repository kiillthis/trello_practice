import { http, HttpResponse } from "msw";
import { fakeBoards, fakeColumns } from "../stories/mockData";
import type { Card } from "../card/types";
import type { Column } from "../column/types";

type NewCardBody = Pick<Card, "title" | "position" | "column_id">;

let columns: Column[] = fakeColumns(3, 5);

export function resetMockData() {
  columns = fakeColumns(3, 5);
}

export const handlers = [
  http.get(`*/rest/v1/boards`, () => {
    return HttpResponse.json(fakeBoards(3));
  }),
  http.get(`*/rest/v1/columns`, () => {
    return HttpResponse.json(columns);
  }),
  http.post(`*/rest/v1/cards`, async ({ request }) => {
    const body = (await request.json()) as NewCardBody;
    const now = new Date().toISOString();
    const newCard: Card = {
      ...body,
      id: crypto.randomUUID(),
      description: null,
      due_date: null,
      created_at: now,
      updated_at: now,
    };

    columns = columns.map((column) =>
      column.id === body.column_id
        ? { ...column, cards: [...column.cards, newCard] }
        : column,
    );

    return HttpResponse.json(newCard, { status: 201 });
  }),
];
