import { useState } from 'react'
import { sentences } from '../data/gameData'
import { Completion, GameShell } from './GameShell'

export default function SentenceBuilder({ onComplete, onExit, theme, onToggleTheme }) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState([])
  const [pool, setPool] = useState(sentences[0].words)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [done, setDone] = useState(false)
  const item = sentences[index]

  function choose(word, poolIndex) {
    setSelected((current) => [...current, { word, id: `${poolIndex}-${word}-${Date.now()}` }])
    setPool((current) => current.filter((_, i) => i !== poolIndex))
  }

  function remove(selectedIndex) {
    const removed = selected[selectedIndex]
    setSelected((current) => current.filter((_, i) => i !== selectedIndex))
    setPool((current) => [...current, removed.word])
  }

  function check() {
    const answer = `${selected.map((entry) => entry.word).join(' ')}${item.answer.endsWith('.') ? '.' : ''}`
    setFeedback(answer === item.answer ? 'correct' : 'incorrect')
  }

  function next() {
    const earned = score + (feedback === 'correct' ? 100 : 0)
    setScore(earned)
    setFeedback(null)
    if (index >= sentences.length - 1) {
      setDone(true)
      onComplete('sentences', earned)
      return
    }
    const nextIndex = index + 1
    setIndex(nextIndex)
    setPool(sentences[nextIndex].words)
    setSelected([])
  }

  if (done) return <Completion title="Sentence Builder complete" score={score} onExit={onExit} onRestart={() => window.location.reload()} />

  return (
    <GameShell title="Sentence Builder" progress={(index + (feedback ? 1 : 0)) / sentences.length} onExit={onExit} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="game-card">
        <p className="eyebrow">Sentence {index + 1} of {sentences.length}</p>
        <h2>Build the English sentence</h2>
        <div className="answer-box" aria-label="Selected words">
          {selected.length === 0 && <span className="placeholder">Tap words below to begin</span>}
          {selected.map((entry, i) => <button key={entry.id} className="word-tile selected" onClick={() => remove(i)}>{entry.word}</button>)}
        </div>
        <div className="word-pool">
          {pool.map((word, i) => <button key={`${word}-${i}`} className="word-tile" onClick={() => choose(word, i)}>{word}</button>)}
        </div>
        {feedback && (
          <div className={`result-panel ${feedback}`}>
            <h3>{feedback === 'correct' ? 'Excellent!' : 'Try again'}</h3>
            <p><strong>Correct:</strong> {item.answer}</p>
            <p><strong>Indonesian:</strong> {item.translation}</p>
            <p>{item.explanation}</p>
            {feedback === 'correct' && <button className="button primary" onClick={next}>Next sentence</button>}
            {feedback === 'incorrect' && <button className="button secondary" onClick={() => setFeedback(null)}>Edit answer</button>}
          </div>
        )}
        {!feedback && <button className="button primary" disabled={!selected.length} onClick={check}>Check sentence</button>}
      </div>
    </GameShell>
  )
}
