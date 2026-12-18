export const keys = {
  boards: ["boards"] as const,
  columns: ["columns"] as const,
  columnsByBoard: (boardId: string) => [...keys.columns, boardId] as const,
};
