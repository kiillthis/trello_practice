delete from cards;
delete from "columns";
delete from boards;

insert into boards (id, title) values
  ('11111111-1111-1111-1111-111111111111', 'Pet project: Trello clone'),
  ('22222222-2222-2222-2222-222222222222', 'Interview prep'),
  ('33333333-3333-3333-3333-333333333333', 'Empty board');

insert into "columns" (id, board_id, title, position) values
  ('a1111111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'To Do',       1),
  ('a1111111-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'In Progress', 2),
  ('a1111111-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'Done',        3),
  ('a2222222-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 'To Learn',    1),
  ('a2222222-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 'Repeating',   2),
  ('a2222222-0000-0000-0000-000000000003', '22222222-2222-2222-2222-222222222222', 'Confident',   3);

insert into cards (column_id, title, description, due_date, position) values
  ('a1111111-0000-0000-0000-000000000001', 'Set up React Router',      'Pages / and /boards/:id',          current_date + 3,  1),
  ('a1111111-0000-0000-0000-000000000001', 'Global styles',            'Reset, box-sizing, CSS variables', null,              2),
  ('a1111111-0000-0000-0000-000000000001', 'Drag & drop with dnd-kit', null,                               current_date + 14, 3),
  ('a1111111-0000-0000-0000-000000000002', 'Connect Supabase',         'Client, api/boards.ts, useBoards', current_date,      1),
  ('a1111111-0000-0000-0000-000000000003', 'User stories',             null,                               null,              1),
  ('a1111111-0000-0000-0000-000000000003', 'DB schema',                'boards, columns, cards',           null,              2),
  ('a2222222-0000-0000-0000-000000000001', 'HTML/CSS block',           'Rendering pipeline, Grid, a11y',   current_date + 1,  1),
  ('a2222222-0000-0000-0000-000000000001', 'TypeScript block',         null,                               current_date + 1,  2),
  ('a2222222-0000-0000-0000-000000000002', 'Spread vs rest',           'Rest collects, spread expands',    null,              1),
  ('a2222222-0000-0000-0000-000000000002', 'React render phases',      'Trigger -> Render -> Commit',      null,              2),
  ('a2222222-0000-0000-0000-000000000003', 'Promise.race vs any',      null,                               null,              1);