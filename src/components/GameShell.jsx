import AudioSettings from './AudioSettings'

export function GameShell({ title, progress, onExit, children, theme, onToggleTheme }) {
  return (
    <main className="game-page">
      <header className="game-header">
        <button className="text-button" onClick={onExit}>← Home</button>
        <strong>{title}</strong>
        <div className="game-header-actions">
          <AudioSettings compact />
          <button className={`theme-toggle ${theme}`} onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <span className="theme-orbit"><i /></span>
          </button>
          <span>{Math.round(progress * 100)}%</span>
        </div>
      </header>
      <div className="progress" aria-label={`${Math.round(progress * 100)}% complete`}>
        <span style={{ width: `${progress * 100}%` }} />
      </div>
      {children}
    </main>
  )
}

export function Completion({ title, score, onExit, onRestart }) {
  return (
    <main className="completion">
      <div className="seal">✓</div>
      <p className="eyebrow">Journey milestone</p>
      <h1>{title}</h1>
      <p>Your score: <strong>{score}</strong></p>
      <div className="action-row centered">
        <button className="button secondary" onClick={onExit}>Home</button>
        <button className="button primary" onClick={onRestart}>Play again</button>
      </div>
    </main>
  )
}
