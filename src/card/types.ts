export interface Card {
  id?: string | null;
  title: string;
  description?: string | null;
  due_date?: string | null;
  position: number;
  created_at?: string;
  updated_at?: string;
}
