'use client';

import { useState, useEffect } from 'react';
import { GameGrid } from '@/components/GameGrid';
import Keyboard from '@/components/Keyboard';
import GameStatus from '@/components/GameStatus';
import { evaluateGuess, checkWin, checkLose, createInitialState } from '@/lib/game';
import { getRandomAnswer, isValidGuess } from '@/lib/words';
import type { GameState, LetterState } from '@/types/game';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>(() => 
    createInitialState(getRandomAnswer())
  );
  const [keyboardState, setKeyboardState] = useState<Record<string, LetterState>>({});
  const [errorMessage, setErrorMessage] = useState('');

  const handleKeyPress = (key: string) => {
    if (gameState.status !== 'playing') return;

    const newState = { ...gameState };
    
    if (key === 'Backspace') {
      if (newState.currentCol > 0) {
        newState.currentCol--;
        newState.rows[newState.currentRow][newState.currentCol] = {
          letter: '',
          state: 'empty'
        };
        setErrorMessage('');
      }
    } else if (key === 'Enter') {
      if (newState.currentCol < 5) {
        setErrorMessage('Not enough letters');
        return;
      }
      
      const guess = newState.rows[newState.currentRow]
        .map(cell => cell.letter)
        .join('')
        .toLowerCase();
      
      if (!isValidGuess(guess)) {
        setErrorMessage('Not in word list');
        return;
      }
      
      setErrorMessage('');
      
      const evaluation = evaluateGuess(guess, newState.answer);
      
      for (let i = 0; i < 5; i++) {
        newState.rows[newState.currentRow][i].state = evaluation[i];
      }
      
      const newKeyboardState = { ...keyboardState };
      for (let i = 0; i < 5; i++) {
        const letter = newState.rows[newState.currentRow][i].letter.toUpperCase();
        const currentState = evaluation[i];
        const existingState = newKeyboardState[letter];
        
        if (!existingState || 
            currentState === 'correct' ||
            (currentState === 'present' && existingState !== 'correct') ||
            (currentState === 'absent' && existingState !== 'correct' && existingState !== 'present')) {
          newKeyboardState[letter] = currentState;
        }
      }
      setKeyboardState(newKeyboardState);
      
      if (checkWin(newState.rows[newState.currentRow])) {
        newState.status = 'won';
        newState.message = 'You Won!';
      } else {
        newState.currentRow++;
        newState.currentCol = 0;
        
        if (checkLose(newState.currentRow, newState.status)) {
          newState.status = 'lost';
          newState.message = newState.answer.toUpperCase();
        }
      }
    } else if (key.length === 1 && key.match(/[a-zA-Z]/)) {
      if (newState.currentCol < 5) {
        newState.rows[newState.currentRow][newState.currentCol] = {
          letter: key.toUpperCase(),
          state: 'empty'
        };
        newState.currentCol++;
        setErrorMessage('');
      }
    }
    
    setGameState(newState);
  };

  const handleNewGame = () => {
    setGameState(createInitialState(getRandomAnswer()));
    setKeyboardState({});
    setErrorMessage('');
  };

  useEffect(() => {
    const handlePhysicalKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        handleKeyPress('Enter');
      } else if (event.key === 'Backspace') {
        handleKeyPress('Backspace');
      } else if (event.key.length === 1 && event.key.match(/[a-zA-Z]/)) {
        handleKeyPress(event.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handlePhysicalKeyPress);
    return () => window.removeEventListener('keydown', handlePhysicalKeyPress);
  }, [gameState, keyboardState]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400">
      <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <header>
          <h1 className="text-4xl font-bold mb-8 text-center text-white drop-shadow-lg">Wordly</h1>
        </header>
        
        <main className="flex flex-col items-center w-full">
          <GameGrid rows={gameState.rows} />
          
          <div className="mt-6 min-h-[80px] flex items-center justify-center" role="status" aria-live="polite">
            {gameState.status === 'playing' && errorMessage && (
              <p className="text-white font-semibold text-center drop-shadow-lg" role="alert">{errorMessage}</p>
            )}
            <GameStatus 
              status={gameState.status} 
              message={gameState.message} 
              onNewGame={handleNewGame}
            />
          </div>
          
          <div className="mt-6 w-full max-w-lg">
            <Keyboard onKeyPress={handleKeyPress} keyboardState={keyboardState} />
          </div>
        </main>
      </div>
    </div>
  );
}
