export type CharacterCategory = "capital" | "small" | "number";

export interface Point {
  x: number;
  y: number;
}

export type StrokeDirection =
  | "down"
  | "up"
  | "right"
  | "left"
  | "diagonal-down-left"
  | "diagonal-down-right"
  | "curved-clockwise"
  | "curved-counterclockwise"
  | "curved";

export interface Stroke {
  id: string;
  order: number;
  path: string;
  startPoint: Point;
  endPoint: Point;
  direction: StrokeDirection;
  checkpoints: Point[];
  estimatedLength: number;
}

export interface Character {
  id: string;
  symbol: string;
  category: CharacterCategory;
  order: number;
  totalStrokes: number;
  viewBox: string;
  strokes: Stroke[];
}

export interface StrokeProgress {
  strokeId: string;
  completed: boolean;
  attempts: number;
  completedAt?: Date | string | null;
}

export interface CharacterProgress {
  characterId: string;
  category: CharacterCategory;
  completed: boolean;
  strokes: StrokeProgress[];
  updatedAt: Date | string;
}

export interface DeviceSession {
  id: string;
  createdAt: Date | string;
  lastActiveAt: Date | string;
}

export interface CategoryProgress {
  category: CharacterCategory;
  totalCharacters: number;
  completedCharacters: number;
  currentCharacterId: string | null;
  isCompleted: boolean;
}
