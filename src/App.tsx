import { useState, useEffect, useCallback } from 'react'
import { FlipPane } from './components/FlipPane'
import { GrandStaffDisplay } from './components/GrandStaffDisplay'
import { PATTERNS_44, PATTERNS_34, PATTERNS_68 } from './data/patterns'
import { useAudioEngine } from './hooks/useAudioEngine'

type TimeSig = '4/4' | '3/4' | '6/8'

export default function App() {
  const [timeSig, setTimeSig]          = useState<TimeSig>('4/4')
  const [rhIdx, setRhIdx]              = useState(0)
  const [lhIdx, setLhIdx]              = useState(3)
  const [flipKey, setFlipKey]          = useState(0)
  const [bpm, setBpmState]             = useState(80)
  const [metronome, setMetronomeState] = useState(true)
  const [rhOn, setRhOnState]           = useState(true)
  const [lhOn, setLhOnState]           = useState(true)
  const [isPlaying, setIsPlaying]      = useState(false)

  const { play, stop, setPatterns, setBpm, setMetronome, setRhOn, setLhOn, getPlaybackInfo } = useAudioEngine()

  const pool = timeSig === '4/4' ? PATTERNS_44 : timeSig === '3/4' ? PATTERNS_34 : PATTERNS_68
  const rhCard = pool[rhIdx]
  const lhCard = pool[lhIdx]

  // Keep audio engine in sync with current patterns / settings
  useEffect(() => { setPatterns(rhCard, lhCard) }, [rhCard, lhCard, setPatterns])
  useEffect(() => { setBpm(bpm) }, [bpm, setBpm])
  useEffect(() => { setMetronome(metronome) }, [metronome, setMetronome])
  useEffect(() => { setRhOn(rhOn) }, [rhOn, setRhOn])
  useEffect(() => { setLhOn(lhOn) }, [lhOn, setLhOn])

  // Reset indices when switching time signature
  const switchTimeSig = useCallback((ts: TimeSig) => {
    if (isPlaying) { stop(); setIsPlaying(false) }
    setTimeSig(ts)
    setRhIdx(0)
    setLhIdx(1)
  }, [isPlaying, stop])

  const handlePlayStop = useCallback(() => {
    if (isPlaying) {
      stop()
      setIsPlaying(false)
    } else {
      play(rhCard, lhCard, bpm, metronome)
      setIsPlaying(true)
    }
  }, [isPlaying, play, stop, rhCard, lhCard, bpm, metronome])

  const shuffleBoth = useCallback(() => {
    const rh = Math.floor(Math.random() * pool.length)
    let lh: number
    do { lh = Math.floor(Math.random() * pool.length) } while (lh === rh && pool.length > 1)
    setRhIdx(rh)
    setLhIdx(lh)
  }, [pool.length])

  return (
    <div className="page">

      {/* ── Top bar ── */}
      <div className="topbar">
        <h1 className="topbar-title serif">Rhythm Flip</h1>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            className={`btn-ghost${timeSig === '4/4' ? ' btn-ghost--on' : ''}`}
            onClick={() => switchTimeSig('4/4')}
          >4/4</button>
          <button
            className={`btn-ghost${timeSig === '3/4' ? ' btn-ghost--on' : ''}`}
            onClick={() => switchTimeSig('3/4')}
          >3/4</button>
          <button
            className={`btn-ghost${timeSig === '6/8' ? ' btn-ghost--on' : ''}`}
            onClick={() => switchTimeSig('6/8')}
          >6/8</button>
        </div>
      </div>

      {/* ── Flip book ── */}
      <div className="card flip-book">
        <FlipPane
          label="Right Hand"
          accentColor="var(--blue)"
          cards={pool}
          index={rhIdx}
          onIndexChange={setRhIdx}
          onFlip={() => setFlipKey(k => k + 1)}
        />
        <div className="grand-staff-wrapper">
          <GrandStaffDisplay
            rhCard={rhCard}
            lhCard={lhCard}
            flipKey={flipKey}
            isPlaying={isPlaying}
            getPlaybackInfo={getPlaybackInfo}
          />
        </div>
        <FlipPane
          label="Left Hand"
          accentColor="var(--green)"
          cards={pool}
          index={lhIdx}
          onIndexChange={setLhIdx}
          onFlip={() => setFlipKey(k => k + 1)}
        />
      </div>

      {/* ── Controls ── */}
      <div className="controls-card card">

        <div className="controls-actions">

          {/* Track toggles */}
          <div className="track-toggles">
            <label className="track-toggle">
              <input type="checkbox" checked={metronome}
                onChange={e => setMetronomeState(e.target.checked)} />
              <span>Metronome</span>
            </label>
            <label className="track-toggle" style={{ color: 'var(--blue)' }}>
              <input type="checkbox" checked={rhOn}
                onChange={e => setRhOnState(e.target.checked)} />
              <span>Right Hand</span>
            </label>
            <label className="track-toggle" style={{ color: 'var(--green)' }}>
              <input type="checkbox" checked={lhOn}
                onChange={e => setLhOnState(e.target.checked)} />
              <span>Left Hand</span>
            </label>
          </div>

          {/* BPM — compact inline */}
          <div className="bpm-inline">
            <span className="bpm-label">BPM</span>
            <input type="range" min={40} max={200} value={bpm}
              onChange={e => { const v = Number(e.target.value); setBpmState(v); setBpm(v) }}
              className="bpm-slider" />
            <span className="bpm-value">{bpm}</span>
          </div>

          <button className="btn-ghost" onClick={shuffleBoth}>⇄ Shuffle</button>

          <button
            className={`btn-primary${isPlaying ? ' btn-primary--stop' : ''}`}
            onClick={handlePlayStop}
          >
            {isPlaying ? '⏹ Stop' : '▶ Play'}
          </button>

        </div>

      </div>

    </div>
  )
}
