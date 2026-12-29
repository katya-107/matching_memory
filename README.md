# Mind Match — Memory Puzzle

A responsive browser-based memory matching game built with HTML, CSS, and vanilla JavaScript.

## Features
- 3 board difficulties: Easy (4×4), Medium (4×6), Hard (6×6)
- Randomized card layout with matching symbol pairs
- Flip and match game mechanics
- Move counter, timer, and completion progress
- Hint mode highlights four possible matching cards
- Quick-start mode reveals the board for 3 seconds
- Win modal with final stats
- Best move score saved locally per difficulty using `localStorage`
- Responsive layout and keyboard-accessible card buttons

## Run it
1. Download or extract the project folder.
2. Open `index.html` in a modern browser.
3. Click **New game**, choose a difficulty, and play.

No framework, build step, or API key is required.

## Files
- `index.html` — page structure and game UI
- `style.css` — responsive styling and card animations
- `script.js` — deck generation, matching rules, timer, hints, scoring, and local best score

## Resume project description
**Mind Match — Interactive Memory Puzzle | HTML, CSS, JavaScript**
- Developed a responsive memory matching game with randomized card decks, match detection, move tracking, and timed gameplay.
- Implemented hint and quick-reveal modes to introduce alternate game mechanics and difficulty customization.
- Added persistent best-score tracking with browser local storage and responsive UI feedback.

## Concepts to explain in an interview
- Fisher–Yates shuffle: unbiased in-place randomization of card order.
- Game state: first selected card, second selected card, move count, matched pair count, and input lock.
- Asynchronous delay: unmatched cards flip back after a short timeout.
- DOM manipulation: creating card buttons, updating classes and labels.
- `localStorage`: keeping a best score between browser sessions.
- Guard conditions: ignoring clicks on revealed/matched cards or while the board is locked.
