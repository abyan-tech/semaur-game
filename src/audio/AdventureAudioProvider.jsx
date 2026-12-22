import { createContext, useContext, useEffect, useRef, useState } from 'react'

const AudioContext = createContext(null)
const STORAGE_KEY = 'watu-semaur-audio'
const defaults = { musicEnabled: true, sfxEnabled: true, musicVolume: 0.70, sfxVolume: 0.55, muteAll: false }

function readPreferences() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    if (stored.musicVolume === 0.35) stored.musicVolume = 0.70
    return { ...defaults, ...stored }
  } catch {
    return defaults
  }
}

class AdventureSynth {
  constructor() {
    this.context = null
    this.master = null
    this.musicGain = null
    this.sfxGain = null
    this.musicNodes = []
    this.musicTimer = null
    this.started = false
  }

  ensure() {
    if (this.context) {
      if (this.context.state === 'suspended') this.context.resume()
      return this.context
    }
    const Context = window.AudioContext || window.webkitAudioContext
    if (!Context) return null
    this.context = new Context()
    this.master = this.context.createGain()
    this.musicGain = this.context.createGain()
    this.sfxGain = this.context.createGain()
    this.musicGain.connect(this.master)
    this.sfxGain.connect(this.master)
    this.master.connect(this.context.destination)
    this.master.gain.value = 0.8
    this.musicGain.gain.value = 0
    this.sfxGain.gain.value = 0.55
    return this.context
  }

  setVolumes(musicVolume, sfxVolume, muteAll) {
    if (!this.context) return
    const now = this.context.currentTime
    this.musicGain.gain.setTargetAtTime(muteAll ? 0 : musicVolume, now, 0.08)
    this.sfxGain.gain.setTargetAtTime(muteAll ? 0 : sfxVolume, now, 0.04)
  }

  startMusic(enabled = true) {
    if (!enabled) return this.stopMusic()
    const context = this.ensure()
    if (!context || this.started) return
    this.started = true
    const targetVolume = this.pendingMusicVolume || 0.70
    const now = context.currentTime
    this.musicGain.gain.cancelScheduledValues(now)
    this.musicGain.gain.setValueAtTime(0.0001, now)
    this.musicGain.gain.exponentialRampToValueAtTime(Math.max(targetVolume, 0.001), now + 1.8)

    const phrases = [
      [146.83, 196, 246.94, 293.66],
      [130.81, 196, 261.63, 392],
      [146.83, 220, 293.66, 440],
      [123.47, 185, 246.94, 369.99],
    ]
    let phraseIndex = 0

    const tone = (frequency, start, duration, type, level, detune = 0) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      const filter = context.createBiquadFilter()
      oscillator.type = type
      oscillator.frequency.value = frequency
      oscillator.detune.value = detune
      filter.type = 'lowpass'
      filter.frequency.value = type === 'sawtooth' ? 1200 : 2400
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(level, start + 0.18)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      oscillator.connect(filter).connect(gain).connect(this.musicGain)
      oscillator.start(start)
      oscillator.stop(start + duration + 0.05)
    }

    const drum = (start, frequency = 58) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(frequency * 1.8, start)
      oscillator.frequency.exponentialRampToValueAtTime(frequency, start + 0.16)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.11, start + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55)
      oscillator.connect(gain).connect(this.musicGain)
      oscillator.start(start)
      oscillator.stop(start + 0.58)
    }

    const playEpicPhrase = () => {
      if (!this.started) return
      const start = context.currentTime + 0.04
      const phrase = phrases[phraseIndex % phrases.length]
      phraseIndex += 1
      phrase.forEach((frequency, index) => {
        tone(frequency, start + index * 0.035, 3.72, 'triangle', 0.018, index % 2 ? 7 : -7)
        if (index > 0) tone(frequency * 2, start + index * 0.04, 2.8, 'sine', 0.008)
      })
      // Brass-like rising fifth and orchestral impact.
      tone(phrase[1], start + 0.18, 2.5, 'sawtooth', 0.024)
      tone(phrase[3], start + 0.38, 2.8, 'sawtooth', 0.019)
      tone(phrase[2], start + 2.05, 1.55, 'triangle', 0.024)
      drum(start, 52)
      drum(start + 1.05, 48)
      drum(start + 2.1, 58)
      drum(start + 3.08, 52)
      // Gamelan/gong-style high metallic accents.
      tone(phrase[3] * 3, start + 0.72, 1.15, 'sine', 0.012)
      tone(phrase[3] * 2.4, start + 2.7, 1.35, 'sine', 0.009)
    }

    playEpicPhrase()
    this.musicTimer = window.setInterval(playEpicPhrase, 3900)
  }

  stopMusic() {
    this.started = false
    if (this.context && this.musicGain) {
      const now = this.context.currentTime
      this.musicGain.gain.cancelScheduledValues(now)
      this.musicGain.gain.setValueAtTime(Math.max(this.musicGain.gain.value, 0.0001), now)
      this.musicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35)
    }
    if (this.musicTimer) window.clearInterval(this.musicTimer)
    this.musicTimer = null
  }

  fade(duration = 350) {
    if (!this.context || !this.musicGain) return
    const now = this.context.currentTime
    const current = this.musicGain.gain.value
    this.musicGain.gain.cancelScheduledValues(now)
    this.musicGain.gain.setValueAtTime(current, now)
    this.musicGain.gain.linearRampToValueAtTime(0.0001, now + duration / 2000)
    this.musicGain.gain.linearRampToValueAtTime(this.pendingMusicVolume || 0.70, now + (duration * 1.5) / 1000)
  }

  setPendingMusicVolume(value) {
    this.pendingMusicVolume = value
  }

  effect(name) {
    const context = this.ensure()
    if (!context) return
    const now = context.currentTime
    const presets = {
      letter: [[520, 0.06, 'sine'], [680, 0.04, 'triangle']],
      remove: [[330, 0.08, 'triangle']],
      button: [[440, 0.05, 'sine']],
      hint: [[660, 0.12, 'sine'], [880, 0.12, 'sine']],
      correct: [[523.25, 0.12, 'triangle'], [659.25, 0.12, 'triangle'], [783.99, 0.16, 'triangle']],
      wrong: [[220, 0.18, 'triangle'], [196, 0.18, 'triangle']],
      next: [[392, 0.1, 'sine'], [523.25, 0.12, 'sine']],
      victory: [[523.25, 0.14, 'triangle'], [659.25, 0.14, 'triangle'], [783.99, 0.18, 'triangle'], [1046.5, 0.22, 'triangle']],
    }
    const notes = presets[name] || presets.button
    notes.forEach(([frequency, duration, type], index) => {
      const start = now + index * duration * 0.7
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = type
      oscillator.frequency.setValueAtTime(frequency, start)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(name === 'wrong' ? 0.075 : 0.095, start + 0.018)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      oscillator.connect(gain).connect(this.sfxGain)
      oscillator.start(start)
      oscillator.stop(start + duration + 0.02)
    })
  }
}

export function AdventureAudioProvider({ children }) {
  const [preferences, setPreferences] = useState(readPreferences)
  const synthRef = useRef(null)
  if (!synthRef.current) synthRef.current = new AdventureSynth()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    synthRef.current.setPendingMusicVolume(preferences.musicEnabled && !preferences.muteAll ? preferences.musicVolume : 0)
  }, [preferences])

  useEffect(() => {
    synthRef.current.setVolumes(preferences.musicVolume, preferences.sfxVolume, preferences.muteAll)
  }, [preferences.musicVolume, preferences.sfxVolume, preferences.muteAll])

  useEffect(() => {
    const unlock = () => {
      synthRef.current.ensure()
      synthRef.current.setVolumes(preferences.musicVolume, preferences.sfxVolume, preferences.muteAll)
      synthRef.current.startMusic(preferences.musicEnabled && !preferences.muteAll)
      document.removeEventListener('pointerdown', unlock)
      document.removeEventListener('keydown', unlock)
    }
    document.addEventListener('pointerdown', unlock, { once: true })
    document.addEventListener('keydown', unlock, { once: true })
    return () => {
      document.removeEventListener('pointerdown', unlock)
      document.removeEventListener('keydown', unlock)
    }
  }, [])

  useEffect(() => {
    synthRef.current.setVolumes(preferences.musicVolume, preferences.sfxVolume, preferences.muteAll)
    if (preferences.musicEnabled && !preferences.muteAll) synthRef.current.startMusic(true)
    else synthRef.current.stopMusic()
  }, [preferences.musicEnabled, preferences.muteAll])

  function playEffect(name) {
    if (!preferences.sfxEnabled || preferences.muteAll) return
    synthRef.current.ensure()
    synthRef.current.effect(name)
  }

  function transition() {
    synthRef.current.fade(350)
  }

  return (
    <AudioContext.Provider value={{ preferences, setPreferences, playEffect, transition, synth: synthRef.current }}>
      {children}
    </AudioContext.Provider>
  )
}

export function useAdventureAudio() {
  const context = useContext(AudioContext)
  if (!context) throw new Error('useAdventureAudio must be used within AdventureAudioProvider')
  return context
}
