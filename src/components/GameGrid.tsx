'use client';

import { Row } from '@/types/game';
import { GameRow } from './GameRow';

interface GameGridProps {
  rows: Row[];
}

export function GameGrid({ rows }: GameGridProps) {
  return (
    <div className="flex flex-col gap-[5px] items-center" role="grid" aria-label="Wordle game grid">
      {rows.map((row, index) => (
        <GameRow key={index} cells={row} />
      ))}
    </div>
  );
}