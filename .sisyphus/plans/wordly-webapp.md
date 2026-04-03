# Wordly Web App — Work Plan

## TL;DR

> **Quick Summary**: Build a Wordle-style 5-letter word guessing game as a web app using Next.js, TypeScript, and Tailwind CSS. Core game only — no animations, no stats, no persistence.
>
> **Deliverables**:
> - Next.js project with TypeScript + Tailwind CSS
> - 6×5 game grid with letter state coloring (green/yellow/gray)
> - On-screen QWERTY keyboard with color feedback
> - Word validation against curated word list
> - Win/lose detection with answer reveal
> - Mobile-first responsive layout
> - New Game button for replay
>
> **Estimated Effort**: Medium
> **Parallel Execution**: YES — 3 waves
> **Critical Path**: Task 1 → Task 3 → Task 5 → Task 7 → Task 8

---

## Context

### Original Request
"Let's create Wordly game as a web app"

### Interview Summary
**Key Discussions**:
- Tech stack: Next.js (App Router) + TypeScript + Tailwind CSS
- Scope: Core game only — word guessing, keyboard feedback, win/lose logic
- Animations: No (static color changes only, no CSS transitions)
- Word list: Small curated list (200-500 common 5-letter English words)
- Mobile: Mobile-first responsive design
- Testing: No automated tests — QA scenarios only
- Stats/persistence: No

### Metis Review
**Identified Gaps** (addressed):
- Word list strategy: Separate answers list (~200-300) from valid guesses list (~500 total) — addressed in Task 3
- Duplicate letter handling: Critical logic — if answer has one "E" and guess has two, only first matching gets colored — addressed in Task 5
- Invalid word handling: Show inline error message, do NOT consume guess turn — addressed in Task 5
- Enter with < 5 letters: Show error, do NOT count as guess — addressed in Task 5
- New Game button: Must appear after win/lose, selects new random word — addressed in Task 7
- QWERTY keyboard layout: Standard layout for muscle memory — addressed in Task 6

---

## Work Objectives

### Core Objective
Build a fully functional Wordle-style word guessing game with a 6×5 grid, on-screen QWERTY keyboard, word validation, win/lose logic, and mobile-first responsive layout.

### Concrete Deliverables
- `app/page.tsx` — Main game page
- `lib/words.ts` — Embedded word lists (answers + valid guesses)
- `lib/game.ts` — Game logic (letter evaluation, win/lose detection, duplicate handling)
- `types/game.ts` — TypeScript types for game state
- `components/GameGrid.tsx` — 6×5 grid component
- `components/GameRow.tsx` — Single row component
- `components/Keyboard.tsx` — On-screen QWERTY keyboard
- `components/GameStatus.tsx` — Win/lose message + New Game button

### Definition of Done
- [ ] Game renders a 6×5 grid with empty cells on load
- [ ] On-screen keyboard displays QWERTY layout with Enter and Backspace
- [ ] Typing letters populates the current row left-to-right (max 5)
- [ ] Backspace removes the last typed letter
- [ ] Enter with < 5 letters shows error message, does NOT consume guess
- [ ] Enter with word not in valid list shows error, does NOT consume guess
- [ ] Valid guess colors letters: green (correct position), yellow (wrong position), absent (gray)
- [ ] Duplicate letter logic works correctly (first match wins)
- [ ] Keyboard colors update to match grid state
- [ ] Win: all 5 green → "You Won!" message + New Game button
- [ ] Lose: 6 failed guesses → reveal answer + New Game button
- [ ] New Game resets grid, keyboard, and selects new random word
- [ ] Layout is mobile-first responsive (phones to desktops)

### Must Have
- QWERTY keyboard layout
- Duplicate letter handling (most complex logic)
- Error messages for invalid input (not in list, too short)
- New Game functionality
- Mobile-first responsive design

### Must NOT Have (Guardrails)
- NO animations (no CSS transitions, no flip, no shake, no bounce)
- NO localStorage or game state persistence
- NO statistics (win streak, guess distribution)
- NO share/copy functionality
- NO dark mode toggle
- NO sound effects
- NO daily word feature
- NO hint system
- NO difficulty levels

---

## Verification Strategy (MANDATORY)

### Test Decision
- **Infrastructure exists**: NO (fresh project)
- **Automated tests**: None
- **QA Policy**: Agent-executed QA scenarios only

### QA Policy
Every task MUST include agent-executed QA scenarios. The executing agent will directly verify each deliverable by running the app and testing behavior via browser.

- **UI**: Use Playwright — Navigate, interact, assert DOM, screenshot
- **Logic**: Use Bash (curl/browser) — Verify visual state and behavior

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Start Immediately — foundation):
├── Task 1: Project scaffolding (Next.js + TS + Tailwind) [quick]
├── Task 2: TypeScript types [quick]
├── Task 3: Word lists [quick]
└── Task 4: Game logic utilities [deep]

Wave 2 (After Wave 1 — core components):
├── Task 5: GameGrid + GameRow components [visual-engineering]
├── Task 6: Keyboard component [visual-engineering]
└── Task 7: GameStatus component [quick]

Wave 3 (After Wave 2 — integration + polish):
├── Task 8: Main game page integration [deep]
└── Task 9: Responsive styling + final QA [visual-engineering]
```

### Dependency Matrix
- **Task 1**: None → blocks all
- **Task 2**: 1 → blocks 4, 5
- **Task 3**: 1 → blocks 4, 8
- **Task 4**: 2, 3 → blocks 8
- **Task 5**: 2 → blocks 8
- **Task 6**: 1 → blocks 8
- **Task 7**: 1 → blocks 8
- **Task 8**: 4, 5, 6, 7 → blocks 9
- **Task 9**: 8 → final

### Agent Dispatch Summary
- **Wave 1**: 4 tasks — T1 → `quick`, T2 → `quick`, T3 → `quick`, T4 → `deep`
- **Wave 2**: 3 tasks — T5 → `visual-engineering`, T6 → `visual-engineering`, T7 → `quick`
- **Wave 3**: 2 tasks — T8 → `deep`, T9 → `visual-engineering`

---

## TODOs

- [x] 1. Initialize Next.js project with TypeScript and Tailwind CSS

  **What to do**:
  - Run `npx create-next-app@latest` in `/home/zeroneroiv/projects/personal/wordly/` with options: TypeScript, Tailwind CSS, App Router, src/ directory, ESLint
  - Verify the project starts with `npm run dev`
  - Clean up default boilerplate: remove default page content, simplify layout
  - Create directory structure: `src/types/`, `src/lib/`, `src/components/`

  **Must NOT do**:
  - Do not add any game logic yet
  - Do not modify default styling beyond cleanup
  - Do not add any additional dependencies

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Standard project scaffolding with create-next-app, no custom logic
  - **Skills**: []
    - No special skills needed for project initialization

  **Parallelization**:
  - **Can Run In Parallel**: NO (foundation — blocks everything)
  - **Parallel Group**: Wave 1
  - **Blocks**: Tasks 2, 3, 4, 5, 6, 7
  - **Blocked By**: None (can start immediately)

  **References**:
  - Official docs: `https://nextjs.org/docs/app/api-reference/create-next-app` — create-next-app CLI options

  **WHY Each Reference Matters**:
  - Ensures correct flags are used (TypeScript, Tailwind, App Router, src/ directory)

  **Acceptance Criteria**:
  - [ ] `npm run dev` starts dev server on localhost:3000
  - [ ] `package.json` contains next, react, typescript, tailwindcss dependencies
  - [ ] `tsconfig.json` exists with strict mode enabled
  - [ ] `tailwind.config.ts` exists and is properly configured
  - [ ] `src/types/`, `src/lib/`, `src/components/` directories exist
  - [ ] Default page shows blank/minimal content (boilerplate removed)

  **QA Scenarios**:

  ```
  Scenario: Project scaffolding creates correct structure
    Tool: Bash
    Preconditions: Empty /home/zeroneroiv/projects/personal/wordly/ directory
    Steps:
      1. Run `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias --use-npm` in the project directory
      2. Run `ls -la src/` to verify src directory exists
      3. Run `ls src/types src/lib src/components` to verify subdirectories
      4. Run `npm run dev` and wait for server to start
      5. Verify localhost:3000 responds with HTTP 200
    Expected Result: Project created with correct structure, dev server starts, page loads
    Failure Indicators: Missing directories, npm errors, dev server fails to start
    Evidence: .sisyphus/evidence/task-1-scaffolding.txt

  Scenario: Default boilerplate is cleaned up
    Tool: Bash
    Preconditions: Project scaffolded
    Steps:
      1. Run `npm run build` to verify build succeeds
      2. Verify no TypeScript errors in build output
    Expected Result: Build succeeds with no errors
    Failure Indicators: Build fails, TypeScript errors
    Evidence: .sisyphus/evidence/task-1-build.txt
  ```

  **Commit**: YES
  - Message: `chore: initialize Next.js project with TypeScript and Tailwind`
  - Files: All project files
  - Pre-commit: `npm run build`

---

- [x] 2. Create TypeScript types for game state
- [x] 3. Create curated word lists

  **What to do**:
  - Create `src/lib/words.ts` with:
    - `ANSWERS`: array of ~200-300 common 5-letter English words (the possible answers)
    - `VALID_GUESSES`: array of additional ~200-300 valid guess words (total ~500 valid words including answers)
    - `ALL_VALID`: combined array of all valid words (answers + guesses) for validation
    - `getRandomAnswer()`: function that returns a random word from ANSWERS
    - `isValidGuess(word: string)`: function that checks if a word is in ALL_VALID
  - All words should be lowercase
  - Words must be exactly 5 letters each
  - No duplicates between answers and valid guesses (answers are also valid guesses)

  **Must NOT do**:
  - Do not fetch words from external APIs
  - Do not include offensive or obscure words
  - Do not add any game logic beyond word selection/validation

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Static data creation with simple utility functions
  - **Skills**: []
    - No special skills needed

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 2)
  - **Blocks**: Tasks 4, 8
  - **Blocked By**: Task 1

  **References**:
  - Word list should include common English words: apple, brain, crane, drive, flame, grape, house, juice, knife, lemon, mango, noble, ocean, plane, quiet, river, stone, table, under, voice, watch, xenon, yacht, zebra, etc.

  **WHY Each Reference Matters**:
  - Common words ensure the game is playable and enjoyable — no obscure vocabulary

  **Acceptance Criteria**:
  - [ ] `src/lib/words.ts` exists and exports all arrays and functions
  - [ ] All words are exactly 5 letters, lowercase
  - [ ] ANSWERS array has 200-300 words
  - [ ] ALL_VALID array has ~500 words total
  - [ ] `getRandomAnswer()` returns a random word from ANSWERS
  - [ ] `isValidGuess("apple")` returns true if "apple" is in the list
  - [ ] `isValidGuess("zzzzz")` returns false
  - [ ] TypeScript compiles without errors

  **QA Scenarios**:

  ```
  Scenario: Word lists are valid
    Tool: Bash
    Preconditions: Project scaffolded (Task 1 complete)
    Steps:
      1. Create src/lib/words.ts
      2. Run `npx tsc --noEmit` to verify compilation
      3. Verify all words are 5 letters: check in code
      4. Verify getRandomAnswer returns a word from ANSWERS array
    Expected Result: File compiles, all words are 5 letters, functions work
    Failure Indicators: TypeScript errors, non-5-letter words, function errors
    Evidence: .sisyphus/evidence/task-3-words.txt
  ```

  **Commit**: YES
  - Message: `feat: add curated word lists for game`
  - Files: `src/lib/words.ts`
  - Pre-commit: `npx tsc --noEmit`

---

- [x] 4. Implement core game logic

  **What to do**:
  - Create `src/lib/game.ts` with the following functions:
    - `evaluateGuess(guess: string, answer: string)`: Returns `LetterState[]` for each letter
      - **Duplicate letter handling**: First match wins. If answer has one "E" and guess has two "E"s, only the first matching "E" gets colored (green or yellow), the second gets gray
      - Algorithm: First pass marks green (correct position), second pass marks yellow (present but wrong position), remaining are absent
    - `checkWin(row: Row)`: Returns true if all 5 cells are 'correct'
    - `checkLose(currentRow: number, status: GameStatus)`: Returns true if currentRow >= 6 and status is not 'won'
    - `createInitialState(answer: string)`: Returns initial `GameState` with empty grid
  - Import types from `src/types/game.ts` and word functions from `src/lib/words.ts`

  **Must NOT do**:
  - Do not create any UI components
  - Do not handle keyboard input — pure logic only
  - Do not use any React hooks or browser APIs

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: Duplicate letter handling is the most complex logic — requires careful algorithm design and testing
  - **Skills**: []
    - No special skills needed, but deep focus required

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 2, 3)
  - **Blocks**: Task 8
  - **Blocked By**: Tasks 2, 3

  **References**:
  - `src/types/game.ts` — LetterState, Row, GameState types to implement against
  - `src/lib/words.ts` — getRandomAnswer, isValidGuess functions to use

  **WHY Each Reference Matters**:
  - evaluateGuess must return LetterState[] matching the type definition
  - createInitialState must use getRandomAnswer for initial answer selection

  **Acceptance Criteria**:
  - [ ] `src/lib/game.ts` exists with all 4 functions exported
  - [ ] `evaluateGuess("crane", "crane")` returns `['correct', 'correct', 'correct', 'correct', 'correct']`
  - [ ] `evaluateGuess("apple", "spare")` correctly handles duplicate E: positions match
  - [ ] `evaluateGuess("speed", "eerie")` — duplicate E handling: first E gets yellow, rest gray
  - [ ] `checkWin` returns true when all cells are 'correct'
  - [ ] `createInitialState` returns valid GameState with 6 empty rows
  - [ ] TypeScript compiles without errors

  **QA Scenarios**:

  ```
  Scenario: evaluateGuess handles exact match
    Tool: Bash (Node REPL or test script)
    Preconditions: game.ts created with evaluateGuess function
    Steps:
      1. Import evaluateGuess from src/lib/game.ts
      2. Call evaluateGuess("crane", "crane")
      3. Assert result is ['correct', 'correct', 'correct', 'correct', 'correct']
    Expected Result: All letters marked as 'correct'
    Failure Indicators: Any letter not 'correct'
    Evidence: .sisyphus/evidence/task-4-exact-match.txt

  Scenario: evaluateGuess handles duplicate letters correctly
    Tool: Bash (Node REPL or test script)
    Preconditions: game.ts created
    Steps:
      1. Call evaluateGuess("speed", "eerie")
      2. Assert: answer "eerie" has three E's, guess "speed" has two E's
      3. First E in speed (index 0) → should be 'absent' (not in eerie at index 0)
      4. Second E in speed (index 3) → should be 'present' (E exists in eerie but wrong position)
      5. Verify no double-counting of duplicate letters
    Expected Result: Duplicate letter logic produces correct LetterState array
    Failure Indicators: Incorrect letter states due to duplicate handling
    Evidence: .sisyphus/evidence/task-4-duplicate.txt

  Scenario: evaluateGuess with all wrong letters
    Tool: Bash (Node REPL or test script)
    Preconditions: game.ts created
    Steps:
      1. Call evaluateGuess("xyzzy", "crane")
      2. Assert result is ['absent', 'absent', 'absent', 'absent', 'absent']
    Expected Result: All letters marked as 'absent'
    Failure Indicators: Any letter not 'absent'
    Evidence: .sisyphus/evidence/task-4-all-wrong.txt

  Scenario: createInitialState creates valid game state
    Tool: Bash (Node REPL or test script)
    Preconditions: game.ts created
    Steps:
      1. Call createInitialState("crane")
      2. Assert answer is "crane"
      3. Assert rows is array of 6 rows
      4. Assert each row has 5 cells with state 'empty'
      5. Assert currentRow is 0, currentCol is 0
      6. Assert status is 'playing'
    Expected Result: Valid initial GameState object
    Failure Indicators: Missing fields, wrong initial values
    Evidence: .sisyphus/evidence/task-4-initial-state.txt
  ```

  **Commit**: YES
  - Message: `feat: implement core game logic with duplicate letter handling`
  - Files: `src/lib/game.ts`
  - Pre-commit: `npx tsc --noEmit`

---

- [x] 5. Build GameGrid and GameRow components
- [x] 6. Build on-screen Keyboard component
- [x] 7. Build GameStatus component

  **What to do**:
  - Create `src/components/GameStatus.tsx`:
    - Accepts `status: GameStatus`, `message: string`, `onNewGame: () => void` props
    - When status is 'playing': render nothing (or empty fragment)
    - When status is 'won': render green "You Won!" message
    - When status is 'lost': render red "Game Over! The word was: {answer}" message
    - When status is not 'playing': render "New Game" button
    - New Game button calls onNewGame on click
    - Styling: centered text, prominent button with hover state

  **Must NOT do**:
  - Do NOT add confetti or celebration animations
  - Do NOT add share functionality
  - Do NOT add statistics display

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Simple conditional rendering component
  - **Skills**: []
    - No special skills needed

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 5, 6)
  - **Blocks**: Task 8
  - **Blocked By**: Task 1

  **References**:
  - `src/types/game.ts:GameStatus` — 'playing' | 'won' | 'lost'
  - `src/types/game.ts:GameState` — for message and status fields

  **WHY Each Reference Matters**:
  - Component must handle all 3 GameStatus values correctly

  **Acceptance Criteria**:
  - [ ] `src/components/GameStatus.tsx` exists and exports GameStatus component
  - [ ] Renders nothing when status is 'playing'
  - [ ] Shows "You Won!" message when status is 'won'
  - [ ] Shows "Game Over! The word was: {answer}" when status is 'lost'
  - [ ] "New Game" button appears after win/lose
  - [ ] onNewGame callback fires on button click
  - [ ] TypeScript compiles without errors

  **QA Scenarios**:

  ```
  Scenario: Playing state shows nothing
    Tool: Playwright
    Preconditions: GameStatus rendered with status='playing'
    Steps:
      1. Verify no win/lose message is visible
      2. Verify no New Game button is visible
    Expected Result: Component renders nothing visible
    Failure Indicators: Any message or button visible
    Evidence: .sisyphus/evidence/task-7-playing.png

  Scenario: Won state shows victory message
    Tool: Playwright
    Preconditions: GameStatus rendered with status='won', message='You Won!'
    Steps:
      1. Verify "You Won!" text is visible
      2. Verify "New Game" button is visible
    Expected Result: Victory message and New Game button displayed
    Failure Indicators: Wrong message or missing button
    Evidence: .sisyphus/evidence/task-7-won.png

  Scenario: Lost state shows game over with answer
    Tool: Playwright
    Preconditions: GameStatus rendered with status='lost', message contains answer
    Steps:
      1. Verify "Game Over" text is visible
      2. Verify the answer word is shown in the message
      3. Verify "New Game" button is visible
    Expected Result: Game over message with answer and New Game button
    Failure Indicators: Missing answer or button
    Evidence: .sisyphus/evidence/task-7-lost.png

  Scenario: New Game button fires callback
    Tool: Playwright
    Preconditions: GameStatus rendered with onNewGame logging
    Steps:
      1. Click "New Game" button
      2. Verify onNewGame callback was called
    Expected Result: Callback fires on click
    Failure Indicators: Callback not called
    Evidence: .sisyphus/evidence/task-7-newgame.txt
  ```

  **Commit**: YES
  - Message: `feat: add GameStatus component with win/lose messages and New Game`
  - Files: `src/components/GameStatus.tsx`
  - Pre-commit: `npx tsc --noEmit`

---

- [x] 8. Integrate all components into main game page

  **What to do**:
  - Update `src/app/page.tsx` to be the main game page:
    - Import and use all components: GameGrid, Keyboard, GameStatus
    - Import game logic: evaluateGuess, checkWin, createInitialState from `src/lib/game.ts`
    - Import word functions: getRandomAnswer, isValidGuess from `src/lib/words.ts`
    - Use React useState for game state management
    - Implement `handleKeyPress(key: string)` function:
      - Letter key (a-z): Add letter to current row if < 5 letters, increment currentCol
      - Backspace: Remove last letter from current row, decrement currentCol
      - Enter:
        - If currentCol < 5: Show error message "Not enough letters", do NOT consume guess
        - If word not in valid list: Show error message "Not in word list", do NOT consume guess
        - If valid: evaluate guess, update row states, check win/lose, advance to next row
    - Implement `handleNewGame()`: Reset state with new random answer
    - Calculate keyboard state from all guessed rows (best state per letter wins)
    - Add physical keyboard support via useEffect with keydown listener
    - Layout: vertical stack — GameGrid on top, GameStatus, Keyboard at bottom
    - Error message: temporary inline text above keyboard, clears on next valid input

  **Must NOT do**:
  - Do NOT add animations for error messages or row transitions
  - Do NOT add localStorage persistence
  - Do NOT add any features beyond core game

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: Complex state management integration — connecting all components, handling edge cases (keyboard input, validation, error messages, win/lose flow)
  - **Skills**: []
    - No special skills needed but deep integration work required

  **Parallelization**:
  - **Can Run In Parallel**: NO (requires all components from Wave 2)
  - **Parallel Group**: Wave 3
  - **Blocks**: Task 9
  - **Blocked By**: Tasks 4, 5, 6, 7

  **References**:
  - `src/components/GameGrid.tsx` — Grid component to import
  - `src/components/Keyboard.tsx` — Keyboard component with onKeyPress callback
  - `src/components/GameStatus.tsx` — Status component with onNewGame callback
  - `src/lib/game.ts` — evaluateGuess, checkWin, createInitialState functions
  - `src/lib/words.ts` — getRandomAnswer, isValidGuess functions
  - `src/types/game.ts` — GameState, LetterState, Cell, Row types

  **WHY Each Reference Matters**:
  - All components must be imported and wired correctly
  - Game logic functions must be called with correct parameters
  - State management must match GameState type

  **Acceptance Criteria**:
  - [ ] `src/app/page.tsx` renders GameGrid, GameStatus, and Keyboard
  - [ ] Physical keyboard input works (type letters, Enter, Backspace)
  - [ ] On-screen keyboard input works (click keys)
  - [ ] Typing adds letters left-to-right, max 5 per row
  - [ ] Backspace removes last typed letter
  - [ ] Enter with < 5 letters shows "Not enough letters" error, does NOT consume guess
  - [ ] Enter with invalid word shows "Not in word list" error, does NOT consume guess
  - [ ] Valid guess evaluates letters and colors the row
  - [ ] Keyboard colors update after each guess
  - [ ] Win shows "You Won!" message and New Game button
  - [ ] Lose shows "Game Over" with answer and New Game button
  - [ ] New Game resets everything and selects new random word
  - [ ] Error messages clear on next valid input
  - [ ] No animations or transitions present
  - [ ] TypeScript compiles and `npm run build` succeeds

  **QA Scenarios**:

  ```
  Scenario: Full game flow — typing and guessing
    Tool: Playwright
    Preconditions: App running on localhost:3000
    Steps:
      1. Navigate to localhost:3000
      2. Type "H" "E" "L" "L" "O" using physical keyboard
      3. Verify letters appear in first row
      4. Press Enter
      5. If "HELLO" is a valid word: row gets colored
      6. If "HELLO" is not valid: "Not in word list" error appears
    Expected Result: Letters populate row, Enter evaluates or shows error
    Failure Indicators: Letters don't appear, Enter doesn't work, wrong error
    Evidence: .sisyphus/evidence/task-8-typing.png

  Scenario: Error handling — too few letters
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Type "H" "E" "L" (only 3 letters)
      2. Press Enter
      3. Verify "Not enough letters" error message appears
      4. Verify row is NOT consumed (still on row 1)
      5. Verify can continue typing to complete the word
    Expected Result: Error shown, guess not consumed, can continue typing
    Failure Indicators: Error not shown, row consumed, can't type more
    Evidence: .sisyphus/evidence/task-8-short-error.png

  Scenario: Error handling — invalid word
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Type "Z" "Z" "Z" "Z" "Z"
      2. Press Enter
      3. Verify "Not in word list" error message appears
      4. Verify row is NOT consumed (still on row 1)
      5. Verify can backspace and type a new word
    Expected Result: Error shown, guess not consumed, can modify word
    Failure Indicators: Error not shown, row consumed
    Evidence: .sisyphus/evidence/task-8-invalid-error.png

  Scenario: Win condition
    Tool: Playwright
    Preconditions: App running, know the answer word
    Steps:
      1. Play game to win (or set answer to known word for testing)
      2. Type the correct word
      3. Press Enter
      4. Verify all 5 cells turn green
      5. Verify "You Won!" message appears
      6. Verify "New Game" button appears
    Expected Result: Win state displayed correctly
    Failure Indicators: Win not detected, message missing
    Evidence: .sisyphus/evidence/task-8-win.png

  Scenario: Lose condition
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Make 6 incorrect guesses (need to know answer to avoid accidental wins)
      2. After 6th wrong guess
      3. Verify "Game Over" message appears
      4. Verify the correct answer is revealed in the message
      5. Verify "New Game" button appears
    Expected Result: Lose state displayed with answer revealed
    Failure Indicators: Lose not detected, answer not shown
    Evidence: .sisyphus/evidence/task-8-lose.png

  Scenario: New Game resets everything
    Tool: Playwright
    Preconditions: App running, game completed (won or lost)
    Steps:
      1. Click "New Game" button
      2. Verify all grid cells are empty
      3. Verify keyboard colors reset to default
      4. Verify status is 'playing' (no win/lose message)
      5. Verify can start typing a new word
    Expected Result: Complete reset of game state
    Failure Indicators: Old state persists, colors don't reset
    Evidence: .sisyphus/evidence/task-8-newgame.png

  Scenario: Physical keyboard support
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Press physical 'A' key
      2. Verify 'A' appears in first cell of current row
      3. Press physical Backspace
      4. Verify cell is cleared
      5. Press physical Enter
      6. Verify appropriate action (error if < 5 letters)
    Expected Result: Physical keyboard works identically to on-screen
    Failure Indicators: Physical keys don't register, wrong behavior
    Evidence: .sisyphus/evidence/task-8-physical-kb.txt

  Scenario: Keyboard colors track guess history
    Tool: Playwright
    Preconditions: App running, made a guess that had correct/present/absent letters
    Steps:
      1. Make a guess
      2. Verify keyboard keys for letters in the guess update their colors
      3. Verify 'correct' (green) takes priority over 'present' (yellow)
      4. Verify 'present' (yellow) takes priority over 'absent' (gray)
    Expected Result: Keyboard state reflects best letter states from all guesses
    Failure Indicators: Wrong colors, priority not working
    Evidence: .sisyphus/evidence/task-8-kb-colors.png
  ```

  **Commit**: YES
  - Message: `feat: integrate game components with state management and input handling`
  - Files: `src/app/page.tsx`
  - Pre-commit: `npm run build`

---

- [x] 9. Responsive styling and final polish

  **What to do**:
  - Review and refine all Tailwind classes for mobile-first responsive design:
    - Grid cells: scale from ~40px on mobile to ~62px on desktop
    - Keyboard: full width on mobile, max-width constrained on desktop
    - Page padding: minimal on mobile, comfortable on desktop
    - Font sizes: readable on all screen sizes
  - Ensure layout doesn't break on:
    - Very narrow screens (320px width)
    - Very wide screens (1920px+)
    - Landscape orientation on mobile
  - Add basic accessibility:
    - aria-labels on keyboard keys
    - role="grid" on GameGrid
    - aria-live="polite" on error messages and status
  - Verify no CSS transitions or animations exist anywhere
  - Final `npm run build` to ensure production build succeeds

  **Must NOT do**:
  - Do NOT add dark mode or theme toggle
  - Do NOT add animations
  - Do NOT add any new features

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Responsive design refinement, accessibility, visual QA
  - **Skills**: []
    - No special skills needed

  **Parallelization**:
  - **Can Run In Parallel**: NO (requires integrated app from Task 8)
  - **Parallel Group**: Wave 3
  - **Blocks**: Final verification
  - **Blocked By**: Task 8

  **References**:
  - `src/app/page.tsx` — Main page with all components
  - `src/components/GameGrid.tsx` — Grid component styling
  - `src/components/Keyboard.tsx` — Keyboard component styling
  - `src/components/GameStatus.tsx` — Status component styling

  **WHY Each Reference Matters**:
  - All components need responsive Tailwind classes reviewed and refined

  **Acceptance Criteria**:
  - [ ] Layout works on 320px width (smallest mobile)
  - [ ] Layout works on 1920px+ width (large desktop)
  - [ ] Grid cells scale appropriately between mobile and desktop
  - [ ] Keyboard is thumb-reachable at bottom on mobile
  - [ ] `npm run build` succeeds
  - [ ] No CSS transitions or animations exist in any file
  - [ ] Basic ARIA attributes present for accessibility
  - [ ] Game is fully playable on mobile viewport

  **QA Scenarios**:

  ```
  Scenario: Mobile responsive layout
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Set viewport to 375×667 (iPhone SE)
      2. Verify grid is visible and cells are appropriately sized
      3. Verify keyboard fills width and keys are touch-friendly
      4. Verify no horizontal scrolling
      5. Take screenshot
    Expected Result: Clean mobile layout, no overflow
    Failure Indicators: Overflow, tiny elements, keyboard cut off
    Evidence: .sisyphus/evidence/task-9-mobile.png

  Scenario: Desktop layout
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Set viewport to 1920×1080
      2. Verify grid is centered and not too large
      3. Verify keyboard is centered with max-width
      4. Verify comfortable spacing
      5. Take screenshot
    Expected Result: Centered, appropriately sized layout
    Failure Indicators: Elements too large/small, not centered
    Evidence: .sisyphus/evidence/task-9-desktop.png

  Scenario: No animations anywhere
    Tool: Bash
    Preconditions: All files created
    Steps:
      1. Search all .tsx and .css files for: transition, animation, transform, @keyframes
      2. Verify no matches found
    Expected Result: Zero animation-related CSS
    Failure Indicators: Any animation/transition/transform found
    Evidence: .sisyphus/evidence/task-9-no-animations.txt

  Scenario: Production build succeeds
    Tool: Bash
    Preconditions: All code complete
    Steps:
      1. Run `npm run build`
      2. Verify build completes with no errors
      3. Verify no TypeScript errors
      4. Verify no ESLint errors
    Expected Result: Clean production build
    Failure Indicators: Build errors, warnings
    Evidence: .sisyphus/evidence/task-9-build.txt

  Scenario: Full end-to-end game playthrough
    Tool: Playwright
    Preconditions: App running on localhost:3000
    Steps:
      1. Navigate to localhost:3000
      2. Play a complete game: type words, press Enter, see colors
      3. Make 6 wrong guesses to lose
      4. Verify game over message and answer shown
      5. Click New Game
      6. Play new game to win
      7. Verify win message appears
      8. Take final screenshot
    Expected Result: Complete game flow works end-to-end
    Failure Indicators: Any break in game flow
    Evidence: .sisyphus/evidence/task-9-e2e.png
  ```

  **Commit**: YES
  - Message: `style: add responsive styling, accessibility, and final polish`
  - Files: All component files, globals.css
  - Pre-commit: `npm run build`

---

## Final Verification Wave

> 4 review tasks run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.

- [x] F1. **Plan Compliance Audit** — `oracle`
  Read the plan end-to-end. For each "Must Have": verify implementation exists (read file, run app). For each "Must NOT Have": search codebase for forbidden patterns — reject with file:line if found. Check evidence files exist in .sisyphus/evidence/. Compare deliverables against plan.
  Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT: APPROVE/REJECT`

- [x] F2. **Code Quality Review** — `unspecified-high`
  Run `npm run build`. Review all changed files for: `as any`/`@ts-ignore`, empty catches, console.log in prod, commented-out code, unused imports. Check AI slop: excessive comments, over-abstraction, generic names (data/result/item/temp). Verify no animations/transitions.
  Output: `Build [PASS/FAIL] | Lint [PASS/FAIL] | Files [N clean/N issues] | VERDICT`

- [x] F3. **Real Manual QA** — `unspecified-high` (+ `playwright` skill)
  Start from clean state. Execute EVERY QA scenario from EVERY task — follow exact steps, capture evidence. Test cross-task integration (features working together, not isolation). Test edge cases: duplicate letters, rapid typing, mobile viewport. Save to `.sisyphus/evidence/final-qa/`.
  Output: `Scenarios [N/N pass] | Integration [N/N] | Edge Cases [N tested] | VERDICT`

- [x] F4. **Scope Fidelity Check** — `deep`
  For each task: read "What to do", read actual files. Verify 1:1 — everything in spec was built (no missing), nothing beyond spec was built (no creep). Check "Must NOT do" compliance. Detect cross-task contamination: Task N touching Task M's files. Flag unaccounted changes.
  Output: `Tasks [N/N compliant] | Contamination [CLEAN/N issues] | Unaccounted [CLEAN/N files] | VERDICT`

---

## Commit Strategy

- **1**: `chore: initialize Next.js project with TypeScript and Tailwind` — all scaffolding files, npm run build
- **2**: `feat: add game state TypeScript types` — src/types/game.ts, npx tsc --noEmit
- **3**: `feat: add curated word lists for game` — src/lib/words.ts, npx tsc --noEmit
- **4**: `feat: implement core game logic with duplicate letter handling` — src/lib/game.ts, npx tsc --noEmit
- **5**: `feat: add GameGrid and GameRow components with color states` — src/components/GameGrid.tsx, src/components/GameRow.tsx, npx tsc --noEmit
- **6**: `feat: add on-screen QWERTY keyboard component` — src/components/Keyboard.tsx, npx tsc --noEmit
- **7**: `feat: add GameStatus component with win/lose messages and New Game` — src/components/GameStatus.tsx, npx tsc --noEmit
- **8**: `feat: integrate game components with state management and input handling` — src/app/page.tsx, npm run build
- **9**: `style: add responsive styling, accessibility, and final polish` — all components + globals.css, npm run build

---

## Success Criteria

### Verification Commands
```bash
npm run dev          # Expected: app runs on localhost:3000
npm run build        # Expected: production build succeeds with no errors
npx tsc --noEmit     # Expected: TypeScript compilation passes
```

### Final Checklist
- [ ] All "Must Have" present: QWERTY keyboard, duplicate letter handling, error messages, New Game, mobile-first
- [ ] All "Must NOT Have" absent: no animations, no persistence, no stats, no share, no dark mode, no sounds
- [ ] `npm run build` succeeds
- [ ] Game playable end-to-end on mobile and desktop
- [ ] Duplicate letter logic verified with test cases
- [ ] Win/lose/New Game flow verified
- [ ] All QA scenarios pass with evidence captured
