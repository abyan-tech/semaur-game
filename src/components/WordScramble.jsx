import { useEffect, useState } from 'react'
import { scrambleWords } from '../data/gameData'
import { Completion, GameShell } from './GameShell'
import { useAdventureAudio } from '../audio/AdventureAudioProvider'

function shuffle(values) {
  const next = [...values]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

export default function WordScramble({ onComplete, onExit, theme, onToggleTheme }) {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [hint, setHint] = useState(false)
  const [done, setDone] = useState(false)
  const [letterPool, setLetterPool] = useState([])
  const [randomizedLetters, setRandomizedLetters] = useState([])
  const [selectedLetters, setSelectedLetters] = useState([])
  const { playEffect } = useAdventureAudio()
  const item = scrambleWords[index]

  useEffect(() => {
    let letters = shuffle(item.scrambled.split(''))
    if (letters.join('').toUpperCase() === item.word && letters.length > 1) {
      letters = [...letters.slice(1), letters[0]]
    }
    setRandomizedLetters(letters)
    setLetterPool(letters.map((letter, letterIndex) => ({ letter, id: `${index}-${letterIndex}-${letter}-${item.word}` })))
    setSelectedLetters([])
    setAnswer('')
  }, [item, index])

  function selectLetter(letterEntry) {
    setLetterPool((current) => current.filter((entry) => entry.id !== letterEntry.id))
    setSelectedLetters((current) => {
      const next = [...current, letterEntry]
      setAnswer(next.map((entry) => entry.letter).join('').toUpperCase())
      return next
    })
    playEffect('letter')
  }

  function removeLetter(letterEntry) {
    setSelectedLetters((current) => {
      const next = current.filter((entry) => entry.id !== letterEntry.id)
      setAnswer(next.map((entry) => entry.letter).join('').toUpperCase())
      return next
    })
    setLetterPool((current) => [...current, letterEntry])
    playEffect('remove')
  }

  function resetLetters() {
    setLetterPool(randomizedLetters.map((letter, letterIndex) => ({ letter, id: `${index}-${letterIndex}-${letter}-${item.word}` })))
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
    if (answer.trim().toUpperCase() === item.word) {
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
          playEffect('victory')
        } else {
          playEffect('next')
          setIndex((value) => value + 1)
        }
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
        <h2>Arrange the scrambled letters to form the correct English word!</h2>
        <div className="scramble-letters" aria-label={`Scrambled letters ${randomizedLetters.join(' ')}`}>
          {randomizedLetters.map((letter, i) => <span key={`${letter}-${i}`}>{letter}</span>)}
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
