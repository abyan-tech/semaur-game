import { useEffect, useState } from 'react'
import ArrangeStory from './components/ArrangeStory'
import SentenceBuilder from './components/SentenceBuilder'
import WordScramble from './components/WordScramble'
import AudioSettings from './components/AudioSettings'
import { AdventureAudioProvider, useAdventureAudio } from './audio/AdventureAudioProvider'
import './App.css'

const destinations = [
  {
    id: 'scramble',
    number: 'I',
    title: 'The Mysterious Forest',
    gameTitle: 'Word Scramble',
    text: 'Ancient symbols have awakened among the trees. Restore their hidden names.',
    className: 'forest-destination',
  },
  {
    id: 'story',
    number: 'II',
    title: 'The Lost Story',
    gameTitle: 'Arrange the Story',
    text: 'The legend lies scattered in the mist. Return each memory to its place.',
    className: 'story-destination',
  },
  {
    id: 'sentences',
    number: 'III',
    title: 'The Final Promise',
    gameTitle: 'Sentence Builder',
    text: 'Speak the words of reunion and awaken the promise that outlived flesh.',
    className: 'promise-destination',
  },
]

export default function App() {
  return (
    <AdventureAudioProvider>
      <AppContent />
    </AdventureAudioProvider>
  )
}

function AppContent() {
  const [page, setPage] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('watu-semaur-theme') || 'light')
  const { transition } = useAdventureAudio()
  const [saved, setSaved] = useState(() => {
    const value = localStorage.getItem('watu-semaur-progress')
    return value ? JSON.parse(value) : { scores: {}, completed: [] }
  })

  useEffect(() => {
    localStorage.setItem('watu-semaur-progress', JSON.stringify(saved))
  }, [saved])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('watu-semaur-theme', theme)
  }, [theme])

  useEffect(() => {
    transition()
  }, [page, theme])

  function toggleTheme() {
    setTheme((current) => current === 'light' ? 'dark' : 'light')
  }

  function complete(id, score) {
    setSaved((current) => ({
      scores: { ...current.scores, [id]: Math.max(current.scores[id] || 0, score) },
      completed: [...new Set([...current.completed, id])],
    }))
  }

  const totalScore = Object.values(saved.scores).reduce((sum, value) => sum + value, 0)
  const progress = (saved.completed.length / 3) * 100

  if (page === 'scramble') return <WordScramble key="scramble" onComplete={complete} onExit={() => setPage('home')} theme={theme} onToggleTheme={toggleTheme} />
  if (page === 'story') return <ArrangeStory key="story" onComplete={complete} onExit={() => setPage('home')} theme={theme} onToggleTheme={toggleTheme} />
  if (page === 'sentences') return <SentenceBuilder key="sentences" onComplete={complete} onExit={() => setPage('home')} theme={theme} onToggleTheme={toggleTheme} />

  function enterMap() {
    document.getElementById('journey-map')?.scrollIntoView({ behavior: 'smooth' })
  }

  function openDestination(destination) {
    setMenuOpen(false)
    setPage(destination)
  }

  return (
    <main className="cinematic-home">
      <nav className="minimal-nav" aria-label="Main navigation">
        <button className="sigil" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Return to top">WS</button>
        <div className="nav-quest">
          <span>Legend progress</span>
          <div className="quest-rail"><i style={{ width: `${progress}%` }} /></div>
        </div>
        <div className="nav-score"><small>Gold</small><strong>{totalScore}</strong></div>
        <div className="desktop-nav-tools">
          <AudioSettings compact />
          <button className={`theme-toggle ${theme}`} onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <span className="theme-orbit"><i /></span>
          </button>
        </div>
        <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label="Open navigation menu">
          <i /><i /><i />
        </button>
      </nav>
      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button onClick={() => { setMenuOpen(false); enterMap() }}>Journey map</button>
        {destinations.map((destination) => (
          <button key={destination.id} onClick={() => openDestination(destination.id)}>
            <span>{destination.number}</span>{destination.gameTitle}
          </button>
        ))}
        <div className="mobile-menu-tools">
          <AudioSettings compact />
          <button className={`theme-toggle ${theme}`} onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <span className="theme-orbit"><i /></span>
          </button>
        </div>
      </div>

      <section className="cinematic-hero">
        <div className="illustrated-landscape" role="img" aria-label="Illustrated Watu Semaur rock formation surrounded by tropical hills and vegetation" />
        <div className="celestial-toggle" aria-hidden="true"><i /></div>
        <div className="hero-treatment" />
        <div className="moonlight" />
        <div className="cloud cloud-a" />
        <div className="cloud cloud-b" />
        <div className="hero-fog fog-one" />
        <div className="hero-fog fog-two" />
        <div className="particles" aria-hidden="true">
          {Array.from({ length: 18 }, (_, index) => <i key={index} />)}
        </div>
        <div className="hero-content">
          <p className="chapter-kicker">An interactive legend from Ngrayun</p>
          <h1>The Legend of <span>Watu Semaur</span></h1>
          <p className="hero-subtitle">A Love Beyond Human Form</p>
          <p className="hero-introduction">Journey through Ponorogo’s living folklore, where love and mystery transformed two souls into stones beneath the Watu Semaur landmark.</p>
          <button className="play-story" onClick={enterMap}>
            <span>Start adventure</span><i>→</i>
          </button>
        </div>
        <div className="scroll-cue"><span>Journey map</span><i /></div>
      </section>

      <section className="journey-map" id="journey-map">
        <div className="map-heading">
          <p>The quest of two souls</p>
          <h2>Choose your path</h2>
          <span />
        </div>
        <div className="adventure-route" aria-label="Adventure map destinations">
          {destinations.map((destination, index) => {
            const complete = saved.completed.includes(destination.id)
            return (
              <button
                className={`destination ${destination.className} ${complete ? 'is-complete' : ''}`}
                key={destination.id}
                onClick={() => setPage(destination.id)}
              >
                <div className="destination-art" aria-hidden="true">
                  <div className="art-sun" />
                  <div className="art-tree tree-a" />
                  <div className="art-tree tree-b" />
                  <div className="art-ground" />
                  {index === 0 && <div className="rune-stone">ᚹ</div>}
                  {index === 1 && <div className="lost-pages"><i /><i /><i /></div>}
                  {index === 2 && <div className="promise-rune">∞</div>}
                </div>
                <div className="destination-copy">
                  <div className="destination-meta">
                    <span>Chapter {destination.number}</span>
                    {complete ? <b>Completed ✓</b> : <b>Unexplored</b>}
                  </div>
                  <p className="destination-location">{destination.title}</p>
                  <h3>{destination.gameTitle}</h3>
                  <p>{destination.text}</p>
                  <span className="enter-destination">Enter destination <i>→</i></span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <footer className="cinematic-footer">
        <span>Watu Semaur</span>
        <p>A legend carried by the stones of Ngrayun</p>
      </footer>
    </main>
  )
}
