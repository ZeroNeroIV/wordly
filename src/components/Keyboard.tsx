import { LetterState } from '@/types/game';

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  keyboardState: Record<string, LetterState>;
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Enter', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Backspace'],
];

function getKeyClass(letter: string, keyboardState: Record<string, LetterState>): string {
  const state = keyboardState[letter];
  
  if (!state || state === 'empty') {
    return 'backdrop-blur-sm bg-white/20 border border-white/30';
  }
  
  switch (state) {
    case 'correct':
      return 'backdrop-blur-sm bg-green-500/70 border border-green-300/50';
    case 'present':
      return 'backdrop-blur-sm bg-yellow-500/70 border border-yellow-300/50';
    case 'absent':
      return 'backdrop-blur-sm bg-gray-500/70 border border-gray-300/50';
    default:
      return 'backdrop-blur-sm bg-white/20 border border-white/30';
  }
}

export default function Keyboard({ onKeyPress, keyboardState }: KeyboardProps) {
  return (
    <div className="flex flex-col gap-1.5 mx-auto max-w-lg px-1">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="flex justify-center gap-1.5"
        >
          {row.map((key) => {
            const isSpecialKey = key === 'Enter' || key === 'Backspace';
            const widthClass = isSpecialKey ? 'min-w-[65px]' : 'min-w-[40px]';

            return (
              <button
                key={key}
                onClick={() => onKeyPress(key)}
                className={`
                  ${widthClass}
                  h-14 sm:h-12
                  rounded font-bold text-sm text-white
                  flex items-center justify-center
                  ${isSpecialKey ? 'px-3' : 'px-0'}
                  ${getKeyClass(key, keyboardState)}
                `}
                aria-label={key}
              >
                {key === 'Backspace' ? '⌫' : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
