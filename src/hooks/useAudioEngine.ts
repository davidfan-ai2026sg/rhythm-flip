import { useRef, useCallback } from 'react'
import type { RhythmCard } from '../data/patterns'

const LOOKAHEAD_SEC = 0.12
const SCHEDULER_MS  = 25

// Master compressor — boosts perceived loudness and prevents clipping
function getMaster(ctx: AudioContext): DynamicsCompressorNode {
  // Attach once to ctx as a side-channel property
  const c = ctx as AudioContext & { _master?: DynamicsCompressorNode }
  if (!c._master) {
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -18
    comp.knee.value      = 6
    comp.ratio.value     = 4
    comp.attack.value    = 0.003
    comp.release.value   = 0.15
    comp.connect(ctx.destination)
    c._master = comp
  }
  return c._master
}

// RIGHT HAND — bright click attack + sustained bell tone scaled to note duration
function rhClick(ctx: AudioContext, time: number, durSec: number) {
  const master = getMaster(ctx)

  // Sharp attack (always short)
  const len  = Math.floor(ctx.sampleRate * 0.035)
  const buf  = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
  }
  const src  = ctx.createBufferSource()
  const hp   = ctx.createBiquadFilter()
  const bp   = ctx.createBiquadFilter()
  const aGain = ctx.createGain()
  src.buffer         = buf
  hp.type            = 'highpass'
  hp.frequency.value = 1800
  bp.type            = 'bandpass'
  bp.frequency.value = 2400
  bp.Q.value         = 8
  aGain.gain.setValueAtTime(0.9, time)
  aGain.gain.exponentialRampToValueAtTime(0.001, time + 0.035)
  src.connect(hp); hp.connect(bp); bp.connect(aGain); aGain.connect(master)
  src.start(time); src.stop(time + 0.04)

  // Sustained bell tone — decays over the note's full duration
  const osc   = ctx.createOscillator()
  const oGain = ctx.createGain()
  osc.type            = 'sine'
  osc.frequency.value = 1200
  oGain.gain.setValueAtTime(0.0, time)
  oGain.gain.linearRampToValueAtTime(0.22, time + 0.008)
  oGain.gain.exponentialRampToValueAtTime(0.001, time + durSec)
  osc.connect(oGain); oGain.connect(master)
  osc.start(time); osc.stop(time + durSec + 0.01)
}

// LEFT HAND — bass thud attack + sustained low tone scaled to note duration
function lhThud(ctx: AudioContext, time: number, durSec: number) {
  const master = getMaster(ctx)

  // Pitched sweep — decays over the note's full duration
  const osc   = ctx.createOscillator()
  const oGain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(120, time)
  osc.frequency.exponentialRampToValueAtTime(55, time + Math.min(0.12, durSec * 0.4))
  oGain.gain.setValueAtTime(0.85, time)
  oGain.gain.exponentialRampToValueAtTime(0.001, time + durSec)
  osc.connect(oGain); oGain.connect(master)
  osc.start(time); osc.stop(time + durSec + 0.01)

  // Short noise burst for punch (always brief)
  const len  = Math.floor(ctx.sampleRate * 0.06)
  const buf  = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2)
  }
  const src   = ctx.createBufferSource()
  const lp    = ctx.createBiquadFilter()
  const nGain = ctx.createGain()
  src.buffer         = buf
  lp.type            = 'lowpass'
  lp.frequency.value = 200
  nGain.gain.setValueAtTime(0.5, time)
  nGain.gain.exponentialRampToValueAtTime(0.001, time + 0.06)
  src.connect(lp); lp.connect(nGain); nGain.connect(master)
  src.start(time); src.stop(time + 0.07)
}

// Metronome tick — gentle sine blip, softer than note hits
function metronomeTick(ctx: AudioContext, time: number, accent: boolean) {
  const master = getMaster(ctx)
  const osc  = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(master)
  osc.type = 'sine'
  osc.frequency.value = accent ? 1200 : 900
  gain.gain.setValueAtTime(accent ? 0.35 : 0.18, time)
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.022)
  osc.start(time)
  osc.stop(time + 0.03)
}

function scheduleBar(
  ctx: AudioContext,
  startTime: number,
  rh: RhythmCard,
  lh: RhythmCard,
  bpm: number,
  metronome: boolean,
  rhOn: boolean,
  lhOn: boolean,
): number {
  const [beats, beatValue] = rh.timeSig
  const beatDur = (60 / bpm) * (4 / beatValue)   // seconds per beat-unit
  const barDur  = beats * beatDur

  let t = 0
  for (const n of rh.notes) {
    if (!n.rest && rhOn) rhClick(ctx, startTime + t * beatDur, n.beats * beatDur)
    t += n.beats
  }

  t = 0
  for (const n of lh.notes) {
    if (!n.rest && lhOn) lhThud(ctx, startTime + t * beatDur, n.beats * beatDur)
    t += n.beats
  }

  if (metronome) {
    for (let b = 0; b < beats; b++) {
      metronomeTick(ctx, startTime + b * beatDur, b === 0)
    }
  }

  return barDur
}

export function useAudioEngine() {
  const ctxRef           = useRef<AudioContext | null>(null)
  const timerRef         = useRef<ReturnType<typeof setTimeout> | null>(null)
  const nextBarRef       = useRef(0)
  const isPlayingRef     = useRef(false)
  const firstBarStartRef = useRef(0)

  const rhRef         = useRef<RhythmCard | null>(null)
  const lhRef         = useRef<RhythmCard | null>(null)
  const bpmRef        = useRef(80)
  const metronomeRef  = useRef(true)
  const rhOnRef       = useRef(true)
  const lhOnRef       = useRef(true)

  const getCtx = () => {
    if (!ctxRef.current || ctxRef.current.state === 'closed') {
      ctxRef.current = new AudioContext()
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume()
    return ctxRef.current
  }

  const runScheduler = useCallback((): void => {
    if (!isPlayingRef.current) return
    const ctx = getCtx()
    const rh  = rhRef.current
    const lh  = lhRef.current
    if (!rh || !lh) return

    while (nextBarRef.current < ctx.currentTime + LOOKAHEAD_SEC) {
      const dur = scheduleBar(
        ctx, nextBarRef.current, rh, lh,
        bpmRef.current, metronomeRef.current,
        rhOnRef.current, lhOnRef.current,
      )
      nextBarRef.current += dur
    }

    timerRef.current = setTimeout(runScheduler, SCHEDULER_MS)
  }, [])

  const play = useCallback((rh: RhythmCard, lh: RhythmCard, bpm: number, metronome: boolean) => {
    // Stop any existing scheduler before starting a new one
    isPlayingRef.current = false
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null }

    rhRef.current        = rh
    lhRef.current        = lh
    bpmRef.current       = bpm
    metronomeRef.current = metronome
    isPlayingRef.current = true

    const ctx = getCtx()
    nextBarRef.current = ctx.currentTime + 0.1
    firstBarStartRef.current = nextBarRef.current
    runScheduler()
  }, [runScheduler])

  const stop = useCallback(() => {
    isPlayingRef.current = false
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const setPatterns  = useCallback((rh: RhythmCard, lh: RhythmCard) => {
    rhRef.current = rh; lhRef.current = lh
  }, [])
  const setBpm       = useCallback((bpm: number)  => { bpmRef.current = bpm }, [])
  const setMetronome = useCallback((on: boolean)  => { metronomeRef.current = on }, [])
  const setRhOn      = useCallback((on: boolean)  => { rhOnRef.current = on }, [])
  const setLhOn      = useCallback((on: boolean)  => { lhOnRef.current = on }, [])

  // Returns timing info for cursor animation; all values from refs so this is stable
  const getPlaybackInfo = useCallback(() => {
    if (!ctxRef.current || !isPlayingRef.current) return null
    const rh = rhRef.current
    if (!rh) return null
    const [beats, beatValue] = rh.timeSig
    const barDur = beats * (60 / bpmRef.current) * (4 / beatValue)
    return {
      ctx: ctxRef.current,
      firstBarStart: firstBarStartRef.current,
      barDur,
      beats,
    }
  }, [])

  return { play, stop, setPatterns, setBpm, setMetronome, setRhOn, setLhOn, getPlaybackInfo }
}
