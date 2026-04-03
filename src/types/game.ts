export type LetterState = 'correct' | 'present' | 'absent' | 'empty';

export type Cell = {
  letter: string;
  state: LetterState;
};

export type Row = [Cell, Cell, Cell, Cell, Cell];

export type GameStatus = 'playing' | 'won' | 'lost';

export type GameState = {
  answer: string;
  rows: Row[];
  currentRow: number;
  currentCol: number;
  status: GameStatus;
  message: string;
};

export type KeyboardKey = {
  letter: string;
  state: LetterState | null;
};