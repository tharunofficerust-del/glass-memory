// Pure game logic for the color memory game. No UI/timing concerns here —
// those live in the component, this file just answers "what happens next".

export const PADS = ['aqua', 'coral', 'lilac', 'lime']

export function createInitialState() {
  return {
    sequence: [],
    playerIndex: 0,
    round: 0,
    best: readBest(),
    phase: 'idle', // idle | showing | watching | success | gameover
  }
}

function readBest() {
  try {
    const v = window.localStorage.getItem('glass-memory-best')
    return v ? parseInt(v, 10) || 0 : 0
  } catch (_) {
    return 0
  }
}

export function saveBest(value) {
  try {
    window.localStorage.setItem('glass-memory-best', String(value))
  } catch (_) {
    /* no-op if storage unavailable */
  }
}

export function nextPad() {
  return PADS[Math.floor(Math.random() * PADS.length)]
}

export function startGame(state) {
  const firstPad = nextPad()
  return {
    ...state,
    sequence: [firstPad],
    playerIndex: 0,
    round: 1,
    phase: 'showing',
  }
}

export function growSequence(state) {
  return {
    ...state,
    sequence: [...state.sequence, nextPad()],
    playerIndex: 0,
    round: state.round + 1,
    phase: 'showing',
  }
}

export function beginWatching(state) {
  return { ...state, phase: 'watching' }
}

// Returns { state, result } where result is 'correct' | 'wrong' | 'round-complete'
export function submitPress(state, pad) {
  const expected = state.sequence[state.playerIndex]
  if (pad !== expected) {
    const best = Math.max(state.best, state.round - 1)
    saveBest(best)
    return {
      state: { ...state, phase: 'gameover', best },
      result: 'wrong',
    }
  }

  const nextIndex = state.playerIndex + 1
  if (nextIndex === state.sequence.length) {
    return {
      state: { ...state, playerIndex: nextIndex, phase: 'success' },
      result: 'round-complete',
    }
  }

  return {
    state: { ...state, playerIndex: nextIndex },
    result: 'correct',
  }
}

export function resetGame(state) {
  return { ...createInitialState(), best: state.best }
}
