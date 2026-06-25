import Game from './components/Game.jsx'

export default function App() {
  return (
    <div className="appshell">
      <div className="blob blob--a" aria-hidden="true" />
      <div className="blob blob--b" aria-hidden="true" />
      <div className="blob blob--c" aria-hidden="true" />
      <Game />
    </div>
  )
}
