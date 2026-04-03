import { LetterState, Cell, Row, GameStatus, GameState } from '../types/game';

/**
 * Evaluates a guess against an answer, returning LetterState for each position.
 * Uses "first match wins" algorithm for duplicate letter handling.
 * 
 * Algorithm:
 * 1. First pass: mark green (correct position)
 * 2. Second pass: mark yellow (present but wrong position) based on remaining letter counts
 * 3. Remaining are absent
 */
export function evaluateGuess(guess: string, answer: string): LetterState[] {
  const result: LetterState[] = Array(5).fill('absent');
  const answerLetters = answer.toLowerCase().split('');
  const guessLetters = guess.toLowerCase().split('');
  
  // Count available letters in answer (will be decremented as we match)
  const availableLetters: Record<string, number> = {};
  for (const letter of answerLetters) {
    availableLetters[letter] = (availableLetters[letter] || 0) + 1;
  }
  
  // First pass: mark correct positions (green)
  for (let i = 0; i < 5; i++) {
    if (guessLetters[i] === answerLetters[i]) {
      result[i] = 'correct';
      availableLetters[guessLetters[i]]--;
    }
  }
  
  // Second pass: mark present but wrong position (yellow)
  for (let i = 0; i < 5; i++) {
    if (result[i] !== 'correct') {
      const letter = guessLetters[i];
      if (availableLetters[letter] > 0) {
        result[i] = 'present';
        availableLetters[letter]--;
      }
    }
  }
  
  return result;
}

/**
 * Checks if a row represents a winning guess.
 * Returns true if all 5 cells have state 'correct'.
 */
export function checkWin(row: Row): boolean {
  return row.every(cell => cell.state === 'correct');
}

/**
 * Checks if the game is lost.
 * Returns true if currentRow >= 6 and status is not 'won'.
 */
export function checkLose(currentRow: number, status: GameStatus): boolean {
  return currentRow >= 6 && status !== 'won';
}

/**
 * Creates the initial game state with the provided answer.
 */
export function createInitialState(answer: string): GameState {
  // Create an empty cell
  const emptyCell = (letter: string = ''): Cell => ({
    letter,
    state: 'empty'
  });
  
  // Create an empty row (5 cells)
  const emptyRow = (): Row => [
    emptyCell(),
    emptyCell(),
    emptyCell(),
    emptyCell(),
    emptyCell()
  ];
  
  // Create 6 empty rows
  const rows: Row[] = Array(6).fill(null).map(() => emptyRow());
  
  return {
    answer: answer.toLowerCase(),
    rows,
    currentRow: 0,
    currentCol: 0,
    status: 'playing',
    message: ''
  };
}
