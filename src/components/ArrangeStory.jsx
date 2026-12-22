import { useState } from 'react'
import { storyEvents } from '../data/gameData'
import { Completion, GameShell } from './GameShell'

const initialOrder = ['wish', 'couple', 'kodok', 'voice', 'semaur', 'offerings']

export default function ArrangeStory({ onComplete, onExit, theme, onToggleTheme }) {
  const [items, setItems] = useState(initialOrder.map((id) => storyEvents.find((event) => event.id === id)))
  const [dragged, setDragged] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [done, setDone] = useState(false)

  function move(from, to) {
    setItems((current) => {
      const next = [...current]
      const [item] = next.splice(from, 1)
      next.splice(to, 0, item)
      return next
    })
  }

  function drop(index) {
    if (dragged === null) return
    move(dragged, index)
    setDragged(null)
  }

  const correct = items.map((item) => item.id).join('|') === storyEvents.map((item) => item.id).join('|')

  function submit() {
    setSubmitted(true)
  }

  function finish() {
    const earned = correct ? 300 : 100
    setDone(true)
    onComplete('story', earned)
  }

  if (done) return <Completion title="Story arranged" score={correct ? 300 : 100} onExit={onExit} onRestart={() => window.location.reload()} />

  return (
    <GameShell title="Arrange the Story" progress={submitted ? 1 : 0.5} onExit={onExit} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="game-card wide">
        <p className="eyebrow">Story timeline</p>
        <h2>Put the events in the correct order</h2>
        <p className="muted">Drag cards, or use the arrows on touch devices.</p>
        <div className="story-list">
          {items.map((item, index) => (
            <div
              className="story-card"
              key={item.id}
              draggable
              onDragStart={() => setDragged(index)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => drop(index)}
            >
              <span className="story-number">{index + 1}</span>
              <p>{item.text}</p>
              <div className="move-buttons">
                <button aria-label={`Move ${item.text} up`} disabled={index === 0} onClick={() => move(index, index - 1)}>↑</button>
                <button aria-label={`Move ${item.text} down`} disabled={index === items.length - 1} onClick={() => move(index, index + 1)}>↓</button>
              </div>
            </div>
          ))}
        </div>
        {!submitted && <button className="button primary" onClick={submit}>Check sequence</button>}
        {submitted && (
          <div className={`result-panel ${correct ? 'correct' : 'incorrect'}`}>
            <h3>{correct ? 'Correct sequence!' : 'Not quite — compare with the correct sequence.'}</h3>
            <ol>
              {storyEvents.map((item) => <li key={item.id}><strong>{item.text}</strong><br /><span>{item.explanation}</span></li>)}
            </ol>
            <button className="button primary" onClick={finish}>Finish game</button>
          </div>
        )}
      </div>
    </GameShell>
  )
}
