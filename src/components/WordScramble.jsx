import { useEffect, useState } from 'react'
import { scrambleWords } from '../data/gameData'
import { Completion, GameShell } from './GameShell'
import { useAdventureAudio } from '../audio/AdventureAudioProvider'

export default function WordScramble({ onComplete, onExit, theme, onToggleTheme }) {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [hint, setHint] = useState(false)
  const [done, setDone] = useState(false)
  const [letterPool, setLetterPool] = useState([])
  const [selectedLetters, setSelectedLetters] = useState([])
  const { playEffect } = useAdventureAudio()
  const item = scrambleWords[index]

  useEffect(() => {
    setLetterPool(item.scrambled.split('').map((letter, letterIndex) => ({ letter, id: `${letter}-${letterIndex}-${item.word}` })))
    setSelectedLetters([])
  }, [item])

  function selectLetter(letterEntry) {
    setLetterPool((current) => current.filter((entry) => entry.id !== letterEntry.id))
    setSelectedLetters((current) => {
      const next = [...current, letterEntry]
      setAnswer(next.map((entry) => entry.letter).join('').toLowerCase())
      return next
    })
    playEffect('letter')
  }

  function removeLetter(letterEntry) {
    setSelectedLetters((current) => {
      const next = current.filter((entry) => entry.id !== letterEntry.id)
      setAnswer(next.map((entry) => entry.letter).join('').toLowerCase())
      return next
    })
    setLetterPool((current) => [...current, letterEntry])
    playEffect('remove')
  }

  function resetLetters() {
    setLetterPool(item.scrambled.split('').map((letter, letterIndex) => ({ letter, id: `${letter}-${letterIndex}-${item.word}` })))
    setSelectedLetters([])
    setAnswer('')
    setFeedback('')
    playEffect('remove')
  }

  function updateAnswer(event) {
    const next = event.target.value
    if (next.length < answer.length) playEffect('remove')
    else if (next.length > answer.length) playEffect('letter')
    setAnswer(next)
  }

  function check() {
    if (answer.trim().toLowerCase() === item.word) {
      playEffect('correct')
      const earned = score + 100
      setScore(earned)
      setFeedback('Correct! Excellent.')
      setTimeout(() => {
        setFeedback('')
        setAnswer('')
        setHint(false)
        if (index >= scrambleWords.length - 1) {
          setDone(true)
          onComplete('scramble', earned)
        } else {
          playEffect('next')
          setIndex((value) => value + 1)
        }
        if (index >= scrambleWords.length - 1) playEffect('victory')
      }, 650)
    } else {
      playEffect('wrong')
      setFeedback('Not quite. Rearrange the letters and try again.')
    }
  }

  if (done) return <Completion title="Word Scramble complete" score={score} onExit={onExit} onRestart={() => window.location.reload()} />

  return (
    <GameShell title="Word Scramble" progress={(index + 1) / scrambleWords.length} onExit={onExit} theme={theme} onToggleTheme={onToggleTheme}>
      <div className="game-card">
        <p className="eyebrow">Word {index + 1} of {scrambleWords.length}</p>
        <h2>Rearrange the letters</h2>
        <div className="scramble-letters" aria-label={`Scrambled letters ${item.scrambled}`}>
          {item.scrambled.split('').map((letter, i) => <span key={`${letter}-${i}`}>{letter}</span>)}
        </div>
        <div className="letter-tray" aria-label="Letter tiles">
          {letterPool.map((entry) => <button key={entry.id} className="letter-tile" onClick={() => selectLetter(entry)}>{entry.letter}</button>)}
        </div>
        {selectedLetters.length > 0 && (
          <div className="selected-letter-tray" aria-label="Selected letters">
            {selectedLetters.map((entry) => <button key={entry.id} className="letter-tile selected" onClick={() => removeLetter(entry)}>{entry.letter}</button>)}
          </div>
        )}
        {hint && <p className="hint">Hint: {item.hint}</p>}
        <label className="field-label" htmlFor="scramble-answer">Your answer</label>
        <input id="scramble-answer" value={answer} onChange={updateAnswer} onKeyDown={(event) => event.key === 'Enter' && check()} />
        {feedback && <p className={`feedback ${feedback.startsWith('Correct') ? 'correct' : 'incorrect'}`}>{feedback}</p>}
        <div className="action-row">
          <button className="button secondary" onClick={() => { playEffect('hint'); setHint(true) }}>Hint</button>
          <button className="button secondary" onClick={resetLetters}>Reset</button>
          <button className="button primary" onClick={() => { playEffect('button'); check() }}>Check answer</button>
        </div>
      </div>
    </GameShell>
  )
}
