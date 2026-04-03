# Wordly Glassmorphism Redesign — Work Plan

## TL;DR

> **Quick Summary**: Apply Glassmorphism design aesthetic to the existing Wordly game while maintaining all functionality. Frosted glass effects, semi-transparent backgrounds, subtle depth, and modern visual hierarchy.
>
> **Deliverables**:
> - Gradient background with glass container
> - Frosted glass game grid cells with colored overlays
> - Glass-effect keyboard buttons
> - Glass card for game status messages
> - Layered visual hierarchy with depth
> - Static glass effects (NO animations per original constraint)
>
> **Estimated Effort**: Small-Medium
> **Parallel Execution**: YES — 2 waves
> **Critical Path**: Task 1 → Task 2 → Task 3

---

## Context

### Original Request
"Let's redesign the web app to use Glassmorphism"

### Current State
- Fully functional Wordly game (completed and verified)
- All 9 implementation tasks + Final Verification Wave complete
- Clean codebase with no animations/transitions
- Mobile-first responsive design
- All game logic working correctly

### Design Goal
Transform the UI with Glassmorphism aesthetic:
- **Frosted glass effect** — backdrop-blur for depth
- **Semi-transparent layers** — subtle backgrounds with opacity
- **Subtle borders & shadows** — soft edges and depth perception
- **Modern elevated aesthetic** — sophisticated visual hierarchy
- **Maintain zero animations** — static glass effects only

---

## Work Objectives

### Core Objective
Apply Glassmorphism design to all UI components while maintaining 100% of existing functionality and constraints.

### Concrete Deliverables
- `src/app/page.tsx` — Gradient background, glass container
- `src/components/GameRow.tsx` — Glass cells with colored overlays
- `src/components/Keyboard.tsx` — Glass button effect
- `src/components/GameStatus.tsx` — Glass message card
- `src/app/globals.css` — Background gradients (if needed)

### Definition of Done
- [ ] Page has gradient background (not plain white)
- [ ] Main game container has frosted glass effect
- [ ] Grid cells have glass appearance with backdrop-blur
- [ ] Colored states (correct/present/absent) use semi-transparent colored overlays on glass
- [ ] Keyboard keys have glass button effect
- [ ] GameStatus messages appear in glass card
- [ ] Subtle borders and shadows add depth
- [ ] Design works on mobile and desktop
- [ ] NO animations or transitions added
- [ ] All existing functionality intact
- [ ] Build succeeds with no errors

### Must Have
- Gradient background (not solid color)
- backdrop-blur on glass elements
- Semi-transparent backgrounds (bg-white/10, bg-black/20 style)
- Subtle borders (border-white/20 style)
- Box shadows for depth
- Colored glass overlays for game states
- Mobile-responsive glass effects

### Must NOT Have (Guardrails)
- NO animations (no transitions, no @keyframes, no motion)
- NO changes to game logic or state management
- NO changes to TypeScript types
- NO removal of accessibility attributes
- NO breaking existing functionality
- NO new dependencies or libraries

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Foundation):
└── Task 1: Add gradient background and main container glass effect [visual-engineering + frontend-ui-ux]

Wave 2 (Components — parallel):
├── Task 2: Apply glass effect to GameGrid cells with colored overlays [visual-engineering + frontend-ui-ux]
├── Task 3: Apply glass effect to Keyboard buttons [visual-engineering + frontend-ui-ux]
└── Task 4: Apply glass effect to GameStatus messages [visual-engineering + frontend-ui-ux]
```

### Dependency Matrix
- **Task 1**: None → blocks 2, 3, 4 (provides visual context)
- **Task 2**: 1 → can run parallel with 3, 4
- **Task 3**: 1 → can run parallel with 2, 4
- **Task 4**: 1 → can run parallel with 2, 3

### Agent Dispatch Summary
- **Wave 1**: 1 task — T1 → `visual-engineering` + `frontend-ui-ux`
- **Wave 2**: 3 tasks (parallel) — T2, T3, T4 → `visual-engineering` + `frontend-ui-ux`

---

## TODOs

- [x] 1. Add gradient background and glass container

  **What to do**:
  - Update `src/app/page.tsx`:
    - Change body background from `bg-white` to gradient (e.g., `bg-gradient-to-br from-purple-400 via-pink-400 to-red-400`)
    - Wrap game content in a glass container div:
      - `backdrop-blur-md` (medium frosted glass)
      - `bg-white/10` (10% white background)
      - `border border-white/20` (subtle white border)
      - `shadow-2xl` (strong shadow for depth)
      - `rounded-2xl` (rounded corners)
      - `p-8` (padding)
    - Ensure header (h1 "Wordly") is inside glass container
  - Test on mobile (320px) and desktop (1920px) — glass effect should work on both
  - Verify no layout breaks, text remains readable

  **Must NOT do**:
  - Do NOT add animations or transitions
  - Do NOT modify game logic or state
  - Do NOT change component props or interfaces

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Pure visual/styling work with Tailwind CSS
  - **Skills**: `frontend-ui-ux`
    - Glassmorphism is a UI/UX design pattern

  **Parallelization**:
  - **Can Run In Parallel**: NO (foundation for other tasks)
  - **Parallel Group**: Wave 1
  - **Blocks**: Tasks 2, 3, 4
  - **Blocked By**: None

  **References**:
  - Current `src/app/page.tsx` — line 119: `className="min-h-screen flex flex-col...bg-white"`
  - Tailwind backdrop-blur: `backdrop-blur-sm`, `backdrop-blur-md`, `backdrop-blur-lg`
  - Tailwind opacity: `bg-white/10`, `bg-white/20`, `border-white/20`

  **WHY Each Reference Matters**:
  - Current implementation uses plain white background — needs gradient
  - Tailwind provides built-in utilities for glassmorphism (backdrop-blur, opacity)
  - Glass container needs backdrop-blur + semi-transparent bg + border + shadow

  **Acceptance Criteria**:
  - [ ] Page background is gradient (not solid white)
  - [ ] Main container has `backdrop-blur-md` or similar
  - [ ] Container has semi-transparent background (`bg-white/10` or similar)
  - [ ] Container has subtle border (`border-white/20` or similar)
  - [ ] Container has box shadow for depth
  - [ ] Layout works on mobile (320px) and desktop (1920px)
  - [ ] Text remains readable on gradient background
  - [ ] No animations or transitions added
  - [ ] Build succeeds: `npm run build` exit code 0

  **QA Scenarios**:

  ```
  Scenario: Gradient background displays correctly
    Tool: Playwright
    Preconditions: App running on localhost:3000
    Steps:
      1. Navigate to localhost:3000
      2. Check page background is gradient (not white)
      3. Verify gradient covers full viewport
      4. Screenshot
    Expected Result: Colorful gradient background visible
    Failure Indicators: Still white background, gradient not visible
    Evidence: .sisyphus/evidence/glass-1-background.png

  Scenario: Glass container effect visible
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Navigate to localhost:3000
      2. Inspect main container element
      3. Verify backdrop-blur is applied
      4. Verify semi-transparent background
      5. Verify border and shadow present
      6. Screenshot
    Expected Result: Frosted glass container with blurred background
    Failure Indicators: No blur, opaque background, no glass effect
    Evidence: .sisyphus/evidence/glass-1-container.png

  Scenario: Mobile responsiveness maintained
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Set viewport to 320px width
      2. Navigate to localhost:3000
      3. Verify glass container fits screen
      4. Verify text readable
      5. Screenshot
    Expected Result: Glass effect works on mobile
    Failure Indicators: Layout breaks, text unreadable
    Evidence: .sisyphus/evidence/glass-1-mobile.png
  ```

  **Commit**: YES
  - Message: `style: add gradient background and glass container effect`
  - Files: `src/app/page.tsx`
  - Pre-commit: `npm run build`

---

- [x] 2. Apply glass effect to GameGrid cells

  **What to do**:
  - Update `src/components/GameRow.tsx`:
    - Modify cell styling to add glass effect:
      - Base glass: `backdrop-blur-sm bg-white/20 border border-white/30`
      - Keep existing size classes: `w-14 h-14 sm:w-16 sm:h-16 md:w-[62px] md:h-[62px]`
      - Keep existing text classes: `text-2xl font-bold uppercase`
    - Update color states to use semi-transparent colored overlays:
      - `correct`: `bg-green-500/60 backdrop-blur-sm border-green-300/50`
      - `present`: `bg-yellow-500/60 backdrop-blur-sm border-yellow-300/50`
      - `absent`: `bg-gray-500/60 backdrop-blur-sm border-gray-300/50`
      - `empty`: `bg-white/20 backdrop-blur-sm border-white/30`
    - Ensure text remains readable on colored glass backgrounds
    - Keep all ARIA attributes intact

  **Must NOT do**:
  - Do NOT add animations or transitions
  - Do NOT modify cell click handlers or game logic
  - Do NOT remove ARIA attributes
  - Do NOT change cell sizes (responsive must be maintained)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Visual styling of game components
  - **Skills**: `frontend-ui-ux`
    - Glassmorphism design pattern

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Tasks 3, 4 after Task 1)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 1

  **References**:
  - Current `src/components/GameRow.tsx` — lines 14-30 (stateColors and cell rendering)
  - Tailwind backdrop-blur + opacity patterns

  **WHY Each Reference Matters**:
  - Current cells use solid colors — need semi-transparent colored glass
  - Must maintain existing responsive sizing
  - ARIA attributes must be preserved

  **Acceptance Criteria**:
  - [ ] Empty cells have glass effect (backdrop-blur, semi-transparent)
  - [ ] Correct state (green) uses semi-transparent green overlay on glass
  - [ ] Present state (yellow) uses semi-transparent yellow overlay on glass
  - [ ] Absent state (gray) uses semi-transparent gray overlay on glass
  - [ ] Text remains readable on all colored glass backgrounds
  - [ ] Cell sizes remain responsive (mobile to desktop)
  - [ ] ARIA attributes preserved (role="gridcell", aria-label)
  - [ ] No animations or transitions added
  - [ ] Build succeeds

  **QA Scenarios**:

  ```
  Scenario: Glass cells display correctly
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Navigate to localhost:3000
      2. Type letters to fill a row
      3. Verify cells have glass effect (blur visible through cells)
      4. Screenshot
    Expected Result: Cells have frosted glass appearance
    Failure Indicators: Opaque cells, no blur effect
    Evidence: .sisyphus/evidence/glass-2-cells-empty.png

  Scenario: Colored glass overlays work
    Tool: Playwright
    Preconditions: App running, know answer word
    Steps:
      1. Type a valid word
      2. Press Enter
      3. Verify colored cells (green/yellow/gray) have glass effect
      4. Verify colors are semi-transparent
      5. Screenshot
    Expected Result: Colored glass cells with backdrop blur
    Failure Indicators: Solid colors, no glass effect on colored states
    Evidence: .sisyphus/evidence/glass-2-cells-colored.png
  ```

  **Commit**: YES
  - Message: `style: apply glass effect to game grid cells`
  - Files: `src/components/GameRow.tsx`
  - Pre-commit: `npm run build`

---

- [x] 3. Apply glass effect to Keyboard buttons

  **What to do**:
  - Update `src/components/Keyboard.tsx`:
    - Modify button inline styles and classes:
      - Base glass: Add to className: `backdrop-blur-sm bg-white/20 border border-white/30`
      - Keep existing size classes: `min-w-[40px]` or `min-w-[65px]`, `h-14 sm:h-12`
      - Remove inline `backgroundColor` style (use Tailwind classes instead)
    - Update keyboard state colors to use semi-transparent overlays:
      - `correct`: `bg-green-500/70 border-green-300/50`
      - `present`: `bg-yellow-500/70 border-yellow-300/50`
      - `absent`: `bg-gray-500/70 border-gray-300/50`
      - `default`/`empty`: `bg-white/20 border-white/30`
    - Keep text white for readability
    - Keep all ARIA labels intact

  **Must NOT do**:
  - Do NOT add animations or transitions
  - Do NOT modify onKeyPress handler or logic
  - Do NOT remove ARIA labels
  - Do NOT change keyboard layout (QWERTY must remain)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Visual styling of keyboard component
  - **Skills**: `frontend-ui-ux`
    - Glassmorphism design pattern

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Tasks 2, 4 after Task 1)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 1

  **References**:
  - Current `src/components/Keyboard.tsx` — lines 13-21 (STATE_COLORS), lines 38-60 (button rendering)
  - Currently uses inline `backgroundColor` style — needs Tailwind classes

  **WHY Each Reference Matters**:
  - Current keyboard uses solid colors via inline styles
  - Need to switch to Tailwind classes for glass effect
  - Must maintain color priority (correct > present > absent)

  **Acceptance Criteria**:
  - [ ] Keyboard buttons have glass effect (backdrop-blur, semi-transparent)
  - [ ] Unused keys have default glass appearance
  - [ ] Correct state keys have semi-transparent green glass
  - [ ] Present state keys have semi-transparent yellow glass
  - [ ] Absent state keys have semi-transparent gray glass
  - [ ] Special keys (Enter, Backspace) have glass effect
  - [ ] Text remains white and readable
  - [ ] ARIA labels preserved
  - [ ] No animations or transitions added
  - [ ] Build succeeds

  **QA Scenarios**:

  ```
  Scenario: Glass keyboard buttons display
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Navigate to localhost:3000
      2. Inspect keyboard buttons
      3. Verify glass effect on all keys
      4. Screenshot
    Expected Result: All keys have frosted glass appearance
    Failure Indicators: Solid opaque buttons, no blur
    Evidence: .sisyphus/evidence/glass-3-keyboard-default.png

  Scenario: Colored glass keyboard states
    Tool: Playwright
    Preconditions: App running
    Steps:
      1. Make a guess
      2. Verify keyboard keys update colors
      3. Verify colored keys have glass effect (semi-transparent)
      4. Screenshot
    Expected Result: Keyboard colors update with glass effect
    Failure Indicators: Solid colors, no glass on colored keys
    Evidence: .sisyphus/evidence/glass-3-keyboard-colored.png
  ```

  **Commit**: YES
  - Message: `style: apply glass effect to keyboard buttons`
  - Files: `src/components/Keyboard.tsx`
  - Pre-commit: `npm run build`

---

- [x] 4. Apply glass effect to GameStatus messages

  **What to do**:
  - Update `src/components/GameStatus.tsx`:
    - Wrap message and button in a glass card container:
      - Add container div: `backdrop-blur-md bg-white/10 border border-white/20 shadow-lg rounded-xl p-6`
    - Update message text styling:
      - Keep existing color logic (green for win, red for lose)
      - Add subtle text shadow for readability on glass
    - Update New Game button styling:
      - Replace solid `bg-blue-600` with glass: `backdrop-blur-sm bg-blue-500/30 border border-blue-300/50`
      - Keep hover state: `hover:bg-blue-500/50`
      - Maintain existing size and text classes
    - Keep ARIA label intact

  **Must NOT do**:
  - Do NOT add animations or transitions
  - Do NOT modify onNewGame handler
  - Do NOT remove ARIA label
  - Do NOT change component logic

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Visual styling of status component
  - **Skills**: `frontend-ui-ux`
    - Glassmorphism design pattern

  **Parallelization**:
  - **Can Run In Parallel**: YES (with Tasks 2, 3 after Task 1)
  - **Parallel Group**: Wave 2
  - **Blocks**: None
  - **Blocked By**: Task 1

  **References**:
  - Current `src/components/GameStatus.tsx` — lines 15-27 (message and button rendering)
  - Currently uses solid backgrounds — need glass

  **WHY Each Reference Matters**:
  - Current status uses solid colors (green-600, red-600, blue-600)
  - Need glass card container for elevated appearance
  - Button needs glass effect with semi-transparent blue

  **Acceptance Criteria**:
  - [ ] Status messages appear in glass card container
  - [ ] Card has backdrop-blur and semi-transparent background
  - [ ] Win message (green) readable on glass
  - [ ] Lose message (red) readable on glass with answer
  - [ ] New Game button has glass effect
  - [ ] Button hover state works (darker glass)
  - [ ] ARIA label preserved on button
  - [ ] No animations or transitions added
  - [ ] Build succeeds

  **QA Scenarios**:

  ```
  Scenario: Win message glass card
    Tool: Playwright
    Preconditions: App running, win the game
    Steps:
      1. Play game to win
      2. Verify "You Won!" appears in glass card
      3. Verify card has backdrop-blur effect
      4. Verify New Game button has glass effect
      5. Screenshot
    Expected Result: Win message in frosted glass card
    Failure Indicators: Solid background, no glass effect
    Evidence: .sisyphus/evidence/glass-4-win.png

  Scenario: Lose message glass card
    Tool: Playwright
    Preconditions: App running, lose the game
    Steps:
      1. Make 6 wrong guesses
      2. Verify "Game Over" with answer appears in glass card
      3. Verify card has backdrop-blur effect
      4. Verify New Game button has glass effect
      5. Screenshot
    Expected Result: Lose message in frosted glass card with answer
    Failure Indicators: Solid background, no glass effect
    Evidence: .sisyphus/evidence/glass-4-lose.png
  ```

  **Commit**: YES
  - Message: `style: apply glass effect to game status messages`
  - Files: `src/components/GameStatus.tsx`
  - Pre-commit: `npm run build`

---

## Final Verification Wave

> 3 review tasks run sequentially. ALL must APPROVE.

- [x] F1. **Visual Design Review**
  Open app in browser. Verify glassmorphism aesthetic is cohesive across all components. Check: gradient background visible, glass containers have backdrop-blur, colored states use semi-transparent overlays, depth/layering present, mobile responsive. Screenshot all states (playing, won, lost) for evidence.
  Output: `Components [4/4 glass] | Gradient [YES] | Mobile [PASS] | VERDICT: APPROVE`

- [x] F2. **Functionality Preservation Check**
  Play complete game session. Verify ALL original functionality intact: typing, backspace, enter validation, error messages, win/lose detection, New Game reset. Verify no regressions. Run `npm run build` to confirm no errors.
  Output: `Gameplay [WORKING] | Build [PASS] | Regressions [NONE] | VERDICT: APPROVE`

- [x] F3. **No-Animation Compliance**
  Search codebase for forbidden patterns: `transition`, `animation`, `@keyframes`. Verify NO animations were added during redesign. All glassmorphism effects must be static (no motion on hover, click, state change).
  Output: `Forbidden Patterns [0 found] | Static Glass [YES] | VERDICT: APPROVE`

---

## Success Criteria

### Verification Commands
```bash
npm run dev          # Expected: app runs with glassmorphism design
npm run build        # Expected: production build succeeds
npx tsc --noEmit     # Expected: TypeScript compilation passes
grep -r "transition\|animation\|@keyframes" src/  # Expected: only word list matches (false positives)
```

### Final Checklist
- [x] Gradient background visible (not plain white)
- [x] All components have glass effect (backdrop-blur + semi-transparent)
- [x] Colored states use semi-transparent overlays (not solid)
- [x] Depth and layering present (borders, shadows)
- [x] Mobile responsive (320px to 1920px)
- [x] All game functionality intact (no regressions)
- [x] No animations or transitions added
- [x] Build succeeds with no errors
- [x] Accessibility preserved (ARIA attributes intact)
