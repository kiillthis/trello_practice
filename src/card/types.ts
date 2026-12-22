export interface Card {
  id: string;
  title: string;
  description: string | null;
  due_date: string | null;
  position: number;
  created_at: string;
  updated_at: string;
  column_id: string;
}
