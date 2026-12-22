import { useState } from 'react'
import { useAdventureAudio } from '../audio/AdventureAudioProvider'

export default function AudioSettings({ compact = false }) {
  const [open, setOpen] = useState(false)
  const { preferences, setPreferences, playEffect } = useAdventureAudio()

  function update(key, value) {
    setPreferences((current) => ({ ...current, [key]: value }))
  }

  return (
    <div className={`audio-settings ${compact ? 'compact' : ''}`}>
      <button className="audio-trigger" onClick={() => { playEffect('button'); setOpen((value) => !value) }} aria-expanded={open} aria-label="Audio settings">♫</button>
      {open && (
        <div className="audio-panel" role="dialog" aria-label="Audio settings">
          <div className="audio-panel-heading">
            <div><small>Adventure</small><strong>Audio settings</strong></div>
            <button onClick={() => setOpen(false)} aria-label="Close audio settings">×</button>
          </div>
          <Toggle label="Background music" checked={preferences.musicEnabled} onChange={(value) => update('musicEnabled', value)} />
          <Volume label="Music volume" value={preferences.musicVolume} onChange={(value) => update('musicVolume', value)} />
          <Toggle label="Sound effects" checked={preferences.sfxEnabled} onChange={(value) => update('sfxEnabled', value)} />
          <Volume label="Effects volume" value={preferences.sfxVolume} onChange={(value) => update('sfxVolume', value)} />
          <Toggle label="Mute all" checked={preferences.muteAll} onChange={(value) => update('muteAll', value)} />
        </div>
      )}
    </div>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="audio-toggle-row">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <i aria-hidden="true" />
    </label>
  )
}

function Volume({ label, value, onChange }) {
  return (
    <label className="audio-volume">
      <span>{label}<b>{Math.round(value * 100)}%</b></span>
      <input type="range" min="0" max="1" step="0.05" value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  )
}
