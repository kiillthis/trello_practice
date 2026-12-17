export const EntityType = {
  Card: "CARD",
  Column: "COLUMN",
  Board: "BOARD",
} as const;

export type EntityType = (typeof EntityType)[keyof typeof EntityType];
