import { useState } from 'react'
import { sentences } from '../data/gameData'
import { Completion, GameShell } from './GameShell'

function shuffle(values) {
  const next = [...values]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

function makePool(words, answer) {
  let shuffled = shuffle(words)
  const expected = normalizeSentence(answer)
  if (normalizeSentence(shuffled.join(' ')) === expected && shuffled.length > 1) {
    shuffled = [...shuffled.slice(1), shuffled[0]]
  }
  return shuffled.map((word, index) => ({ word, id: `${word}-${index}-${Math.random()}` }))
}

function normalizeSentence(sentence) {
  return sentence
    .toLowerCase()
    .replace(/[.!?]+$/g, '')
    .replace(/[.!?]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export default function SentenceBuilder({ onComplete, onExit, theme, onToggleTheme }) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState([])
  const [pool, setPool] = useState(() => makePool(sentences[0].words, sentences[0].answer))
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [done, setDone] = useState(false)
  const item = sentences[index]

  function choose(entry) {
    setSelected((current) => [...current, entry])
    setPool((current) => current.filter((candidate) => candidate.id !== entry.id))
  }

  function remove(selectedIndex) {
    const removed = selected[selectedIndex]
    setSelected((current) => current.filter((_, i) => i !== selectedIndex))
    setPool((current) => [...current, removed])
  }

  function moveSelected(from, to) {
    setSelected((current) => {
      if (to < 0 || to >= current.length) return current
      const next = [...current]
      const [entry] = next.splice(from, 1)
      next.splice(to, 0, entry)
      return next
    })
  }

  function check() {
    const answer = selected.map((entry) => entry.word).join(' ')
    if (normalizeSentence(answer) === normalizeSentence(item.answer)) {
      const earned = score + 100
      setScore(earned)
      setFeedback('correct')
    } else {
      setFeedback('incorrect')
    }
  }

  function next() {
    if (index >= sentences.length - 1) {
      setDone(true)
      onComplete('sentences', score)
      return
    }
    const nextIndex = index + 1
    setIndex(nextIndex)
    setPool(makePool(sentences[nextIndex].words, sentences[nextIndex].answer))
    setSelected([])
    setFeedback(null)
  }

  if (done) return <Completion title="Sentence Builder complete" score={score} onExit={onExit} onRestart={() => window.location.reload()} />

  return (
    <GameShell title="Sentence Builder" progress={(index + (feedback === 'correct' ? 1 : 0)) / sentences.length} onExit={onExit} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="game-card">
        <p className="eyebrow">Sentence {index + 1} of {sentences.length}</p>
        <h2>Arrange the scrambled words into a correct English sentence!</h2>
        <div className="answer-box" aria-label="Selected words">
          {selected.length === 0 && <span className="placeholder">Tap words below to begin</span>}
          {selected.map((entry, i) => (
            <div className="sentence-selection" key={entry.id}>
              <button className="word-tile selected" onClick={() => remove(i)} title="Remove word">{entry.word}</button>
              <div className="sentence-move-buttons">
                <button aria-label={`Move ${entry.word} left`} disabled={i === 0} onClick={() => moveSelected(i, i - 1)}>←</button>
                <button aria-label={`Move ${entry.word} right`} disabled={i === selected.length - 1} onClick={() => moveSelected(i, i + 1)}>→</button>
              </div>
            </div>
          ))}
        </div>
        <div className="word-pool">
          {pool.map((entry) => <button key={entry.id} className="word-tile" onClick={() => choose(entry)}>{entry.word}</button>)}
        </div>
        {feedback && (
          <div className={`result-panel ${feedback}`}>
            <h3>{feedback === 'correct' ? 'Excellent!' : 'Try again'}</h3>
            {feedback === 'correct' && <p><strong>Correct sentence:</strong> {item.answer}</p>}
            {feedback === 'incorrect' && <p>The words are not in the correct order. Remove or rearrange them and try again.</p>}
            {feedback === 'correct' && <button className="button primary" onClick={next}>{index === sentences.length - 1 ? 'Finish game' : 'Next sentence'}</button>}
            {feedback === 'incorrect' && <button className="button secondary" onClick={() => setFeedback(null)}>Edit answer</button>}
          </div>
        )}
        {!feedback && <button className="button primary" disabled={!selected.length} onClick={check}>Check sentence</button>}
      </div>
    </GameShell>
  )
}
