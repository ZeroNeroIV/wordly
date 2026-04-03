import type { GameStatus } from '@/types/game';

interface GameStatusProps {
  status: GameStatus;
  message: string;
  onNewGame: () => void;
}

export default function GameStatus({ status, message, onNewGame }: GameStatusProps) {
  if (status === 'playing') {
    return null;
  }

  const isWon = status === 'won';

  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-lg rounded-xl p-6 flex flex-col items-center gap-4">
      <div className={`text-center text-2xl font-bold drop-shadow-lg ${isWon ? 'text-green-300' : 'text-red-300'}`}>
        {isWon ? 'You Won!' : `Game Over! The word was: ${message}`}
      </div>
      <button
        onClick={onNewGame}
        className="px-6 py-3 backdrop-blur-sm bg-blue-500/30 border border-blue-300/50 text-white text-lg font-semibold rounded-lg hover:bg-blue-500/50"
        aria-label="Start a new game"
      >
        New Game
      </button>
    </div>
  );
}