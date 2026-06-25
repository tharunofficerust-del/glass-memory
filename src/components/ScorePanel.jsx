export default function ScorePanel({ round, best }) {
  return (
    <div className="scorepanel">
      <div className="scorepanel__item">
        <span className="scorepanel__label">Round</span>
        <span className="scorepanel__value" key={`r-${round}`}>{round}</span>
      </div>
      <div className="scorepanel__divider" aria-hidden="true" />
      <div className="scorepanel__item">
        <span className="scorepanel__label">Best</span>
        <span className="scorepanel__value scorepanel__value--best" key={`b-${best}`}>{best}</span>
      </div>
    </div>
  )
}
