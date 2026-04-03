'use client';

import { Cell } from '@/types/game';

interface GameRowProps {
  cells: Cell[];
}

const stateColors: Record<Cell['state'], string> = {
  correct: 'bg-green-500/60 backdrop-blur-sm border border-green-300/50 text-white',
  present: 'bg-yellow-500/60 backdrop-blur-sm border border-yellow-300/50 text-white',
  absent: 'bg-gray-500/60 backdrop-blur-sm border border-gray-300/50 text-white',
  empty: 'bg-white/20 backdrop-blur-sm border border-white/30 text-white',
};

export function GameRow({ cells }: GameRowProps) {
  return (
    <div className="flex gap-1" role="row">
      {cells.map((cell, index) => (
        <div
          key={index}
          className={`w-14 h-14 sm:w-16 sm:h-16 md:w-[62px] md:h-[62px] flex items-center justify-center font-bold text-2xl uppercase ${stateColors[cell.state]}`}
          role="gridcell"
          aria-label={cell.letter ? `${cell.letter} ${cell.state}` : 'empty'}
        >
          {cell.letter}
        </div>
      ))}
    </div>
  );
}