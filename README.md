# Glass Memory

A polished, liquid-glass themed color memory game (Simon-style), built with React + Vite. No backend, no extra dependencies beyond React itself.

## How to play

Watch the pads light up in a sequence, then tap them back in the same order. Every round the sequence grows by one. The game ends the moment you tap the wrong pad — try to beat your best round, which is saved on your device.

## Features

- Mobile-first liquid glass UI: frosted, blurred glass panels over softly drifting color blobs
- Glossy "light sweep" animation across each pad as it lights up, glass-like glow on the active pad
- Score panel with animated round/best counters, best score persisted in local storage
- Round-complete bump animation, game-over card with a quick retry button
- Fully responsive: scales for small phones and landscape orientation
- Calm, readable color set: aqua, coral, lilac, lime — no neon, no harsh contrast

## Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`). Best viewed at phone width, or open directly on your phone.

## Build for production

```bash
npm run build
npm run preview
```

`npm run build` outputs static files to `dist/`, deployable anywhere (Vercel, Netlify, GitHub Pages) or run directly by opening `dist/index.html`.

## Project structure

```
src/
  gameEngine.js           pure game logic (sequence, rounds, win/lose) — no UI
  App.jsx                 root component + ambient glass background
  styles.css              all styling, glass effects, and animations
  components/
    Game.jsx              game state, timing, and flow control
    GlassPad.jsx           a single glass pad with light-sweep animation
    ScorePanel.jsx         round / best score display
```

## Customizing

- Colors are CSS variables at the top of `src/styles.css` (`--aqua`, `--coral`, `--lilac`, `--lime`, plus the `--sky-*` background tones) — swap these to retheme the whole game.
- Game pacing (flash duration, gap between flashes) is controlled by `FLASH_MS` and `GAP_MS` constants at the top of `src/components/Game.jsx`.
- Game logic is fully decoupled from the UI in `src/gameEngine.js`, so it's easy to extend (e.g. add a timer, more pads, difficulty levels) without touching component code.
