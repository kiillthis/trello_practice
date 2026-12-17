ALTER TABLE columns DROP CONSTRAINT columns_board_id_fkey;
ALTER TABLE cards DROP CONSTRAINT cards_column_id_fkey;

ALTER TABLE cards ADD CONSTRAINT cards_columns_fk_key FOREIGN KEY (column_id) REFERENCES columns (id) ON DELETE CASCADE;
ALTER TABLE columns ADD CONSTRAINT columns_boards_fk_key FOREIGN KEY (board_id) REFERENCES boards (id) ON DELETE CASCADE;