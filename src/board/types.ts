export interface Board {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface BoardTabProps {
  board: Board;
}

export interface BoardTabsProps {
  boards: Board[];
}
