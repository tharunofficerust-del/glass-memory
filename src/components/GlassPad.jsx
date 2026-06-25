export default function GlassPad({ color, label, active, disabled, onPress }) {
  return (
    <button
      type="button"
      className={`pad pad--${color} ${active ? 'pad--active' : ''}`}
      disabled={disabled}
      aria-label={label}
      onPointerDown={() => !disabled && onPress?.(color)}
    >
      <span className="pad__sheen" aria-hidden="true" />
      <span className="pad__core" aria-hidden="true" />
    </button>
  )
}
