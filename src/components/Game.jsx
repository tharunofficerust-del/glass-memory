import { useEffect, useRef, useState } from 'react'
import GlassPad from './GlassPad.jsx'
import ScorePanel from './ScorePanel.jsx'
import {
  createInitialState,
  startGame,
  growSequence,
  beginWatching,
  submitPress,
  resetGame,
  PADS,
} from '../gameEngine.js'

const PAD_LABELS = { aqua: 'Aqua pad', coral: 'Coral pad', lilac: 'Lilac pad', lime: 'Lime pad' }
const FLASH_MS = 620
const GAP_MS = 260
const STARTUP_DELAY_MS = 500

export default function Game() {
  const [state, setState] = useState(createInitialState())
  const [litPad, setLitPad] = useState(null)
  const [wrongPad, setWrongPad] = useState(null)
  const [bump, setBump] = useState(false)
  const timers = useRef([])

  function clearTimers() {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }

  function after(ms, fn) {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
    return id
  }

  useEffect(() => clearTimers, [])

  // Drive the "show sequence" animation whenever we enter the showing phase.
  useEffect(() => {
    if (state.phase !== 'showing') return
    clearTimers()
    setLitPad(null)

    state.sequence.forEach((pad, i) => {
      after(STARTUP_DELAY_MS + i * (FLASH_MS + GAP_MS), () => {
        setLitPad(pad)
        after(FLASH_MS, () => setLitPad(null))
      })
    })

    after(STARTUP_DELAY_MS + state.sequence.length * (FLASH_MS + GAP_MS), () => {
      setState((s) => beginWatching(s))
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase, state.sequence.length])

  // Briefly celebrate a completed round, then grow the sequence.
  useEffect(() => {
    if (state.phase !== 'success') return
    setBump(true)
    const t1 = window.setTimeout(() => setBump(false), 500)
    const t2 = window.setTimeout(() => {
      setState((s) => growSequence(s))
    }, 700)
    timers.current.push(t1, t2)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase])

  function handlePadPress(pad) {
    if (state.phase !== 'watching') return
    setLitPad(pad)
    after(180, () => setLitPad(null))

    const { state: nextState, result } = submitPress(state, pad)
    if (result === 'wrong') {
      setWrongPad(pad)
      after(420, () => setWrongPad(null))
    }
    setState(nextState)
  }

  function handleStart() {
    setLitPad(null)
    setWrongPad(null)
    setState((s) => startGame(resetGame(s)))
  }

  function handleRetry() {
    setLitPad(null)
    setWrongPad(null)
    clearTimers()
    setState((s) => resetGame(s))
  }

  const isIdle = state.phase === 'idle'
  const isGameOver = state.phase === 'gameover'
  const isInteractive = state.phase === 'watching'

  return (
    <div className="game">
      <div className="game__header">
        <span className="game__brand">Glass Memory</span>
        <ScorePanel round={Math.max(0, state.round - (isGameOver ? 1 : 0))} best={state.best} />
      </div>

      <div className={`board ${bump ? 'board--bump' : ''}`}>
        <div className="board__halo" aria-hidden="true" />
        <div className="pads">
          {PADS.map((color) => (
            <GlassPad
              key={color}
              color={color}
              label={PAD_LABELS[color]}
              active={litPad === color || wrongPad === color}
              disabled={!isInteractive}
              onPress={handlePadPress}
            />
          ))}
        </div>

        <div className="board__center">
          {isIdle && (
            <button type="button" className="ctabtn" onClick={handleStart}>
              Play
            </button>
          )}
          {state.phase === 'showing' && <span className="board__hint">Watch…</span>}
          {isInteractive && <span className="board__hint board__hint--active">Your turn</span>}
          {isGameOver && (
            <div className="gameover">
              <span className="gameover__title">Cleared {Math.max(0, state.round - 1)}</span>
              <button type="button" className="ctabtn ctabtn--retry" onClick={handleRetry}>
                Try again
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="game__footer">Repeat the pattern. Each round adds one more step.</p>
    </div>
  )
}
