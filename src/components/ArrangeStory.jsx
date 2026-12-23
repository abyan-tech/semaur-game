import { useState } from 'react'
import { storyQuestions } from '../data/gameData'
import { Completion, GameShell } from './GameShell'

function shuffle(values) {
  const next = [...values]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

function shuffleQuestion(question) {
  let events = shuffle(question.events)
  if (events.map((event) => event.id).join('|') === question.answer.join('|') && events.length > 1) {
    events = [...events.slice(1), events[0]]
  }
  return events
}

export default function ArrangeStory({ onComplete, onExit, theme, onToggleTheme }) {
  const [index, setIndex] = useState(0)
  const [items, setItems] = useState(() => shuffleQuestion(storyQuestions[0]))
  const [dragged, setDragged] = useState(null)
  const [status, setStatus] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const question = storyQuestions[index]

  function move(from, to) {
    setItems((current) => {
      const next = [...current]
      const [item] = next.splice(from, 1)
      next.splice(to, 0, item)
      return next
    })
  }

  function drop(targetIndex) {
    if (dragged === null) return
    move(dragged, targetIndex)
    setDragged(null)
  }

  function submit() {
    const correct = items.map((item) => item.id).join('|') === question.answer.join('|')
    setStatus(correct ? 'correct' : 'incorrect')
  }

  function nextQuestion() {
    const earned = score + 100
    setScore(earned)
    setStatus(null)
    if (index >= storyQuestions.length - 1) {
      setDone(true)
      onComplete('story', earned)
      return
    }
    const nextIndex = index + 1
    setIndex(nextIndex)
    setItems(shuffleQuestion(storyQuestions[nextIndex]))
  }

  if (done) return <Completion title="Story arranged" score={score} onExit={onExit} onRestart={() => window.location.reload()} />

  return (
    <GameShell title="Arrange the Story" progress={(index + (status === 'correct' ? 1 : 0)) / storyQuestions.length} onExit={onExit} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="game-card wide">
        <p className="eyebrow">Question {index + 1} of {storyQuestions.length}</p>
        <h2>Arrange the following events into the correct chronological order!</h2>
        <h3>{question.title}</h3>
        <p className="muted">Drag cards on desktop, or use the arrows on touch devices.</p>
        <div className="story-list">
          {items.map((item, itemIndex) => (
            <div
              className="story-card"
              key={item.id}
              draggable
              onDragStart={() => setDragged(itemIndex)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => drop(itemIndex)}
            >
              <span className="story-number">{itemIndex + 1}</span>
              <p>{item.text}</p>
              <div className="move-buttons">
                <button aria-label={`Move ${item.text} up`} disabled={itemIndex === 0} onClick={() => move(itemIndex, itemIndex - 1)}>↑</button>
                <button aria-label={`Move ${item.text} down`} disabled={itemIndex === items.length - 1} onClick={() => move(itemIndex, itemIndex + 1)}>↓</button>
              </div>
            </div>
          ))}
        </div>
        {status !== 'correct' && <button className="button primary" onClick={submit}>Check sequence</button>}
        {status && (
          <div className={`result-panel ${status}`}>
            <h3>{status === 'correct' ? 'Correct sequence!' : 'Not quite. Please rearrange the events and try again.'}</h3>
            {status === 'incorrect' && <button className="button secondary" onClick={() => setStatus(null)}>Edit sequence</button>}
            {status === 'correct' && <button className="button primary" onClick={nextQuestion}>{index === storyQuestions.length - 1 ? 'Finish game' : 'Next question'}</button>}
          </div>
        )}
      </div>
    </GameShell>
  )
}
