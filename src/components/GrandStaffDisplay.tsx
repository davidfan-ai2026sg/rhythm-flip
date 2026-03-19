import { useEffect, useRef } from 'react'
import { Renderer, Stave, StaveNote, Voice, Beam, Dot, Formatter } from 'vexflow'
import type { RhythmCard } from '../data/patterns'

interface PlaybackInfo {
  ctx: AudioContext
  firstBarStart: number
  barDur: number
  beats: number
}

interface Props {
  rhCard: RhythmCard
  lhCard: RhythmCard
  flipKey: number
  isPlaying: boolean
  getPlaybackInfo: () => PlaybackInfo | null
}

const INK = '#1a1201'

function buildNote(dur: string, dots: number, rest: boolean): StaveNote {
  const vfDur = rest ? `${dur}r` : dur
  // dots in constructor → correct intrinsicTicks via parseNoteStruct
  const vn = new StaveNote({ keys: ['b/4'], duration: vfDur, dots })
  for (let i = 0; i < dots; i++) vn.addModifier(new Dot(), 0)
  vn.setStyle({ fillStyle: INK, strokeStyle: INK })
  return vn
}

export function GrandStaffDisplay({ rhCard, lhCard, flipKey, isPlaying, getPlaybackInfo }: Props) {
  const staffRef    = useRef<HTMLDivElement>(null)
  const cursorRef   = useRef<HTMLDivElement>(null)
  const rafRef      = useRef<number>(0)
  const timingsRef  = useRef<{ beat: number; x: number }[]>([])
  const cursorGeom  = useRef<{ top: number; height: number }>({ top: 15, height: 150 })

  // ── Draw notation ──────────────────────────────────────────────────────────
  useEffect(() => {
    const el = staffRef.current
    if (!el) return
    el.innerHTML = ''

    const W = el.offsetWidth || 580
    const H = 210

    const renderer = new Renderer(el, Renderer.Backends.SVG)
    renderer.resize(W, H)
    const ctx = renderer.getContext()
    ctx.setFont('Arial', 10)

    const [beats, beatValue] = rhCard.timeSig

    const rhNotes = rhCard.notes.map(n => buildNote(n.dur, n.dots, n.rest))
    const lhNotes = lhCard.notes.map(n => buildNote(n.dur, n.dots, n.rest))

    const voice1 = new Voice({ numBeats: beats, beatValue }).setStrict(false)
    const voice2 = new Voice({ numBeats: beats, beatValue }).setStrict(false)
    voice1.addTickables(rhNotes)
    voice2.addTickables(lhNotes)

    const staveX = 10
    const staveW = W - 20
    const stave1 = new Stave(staveX, 20, staveW)
    stave1.addClef('percussion').addTimeSignature(`${beats}/${beatValue}`)
    stave1.setStyle({ strokeStyle: INK, fillStyle: INK })

    const stave2 = new Stave(staveX, 120, staveW)
    stave2.addClef('percussion').addTimeSignature(`${beats}/${beatValue}`)
    stave2.setStyle({ strokeStyle: INK, fillStyle: INK })

    // Single shared Formatter — guarantees same tick→pixel mapping for both staves
    const formatWidth = staveW - (stave1.getNoteStartX() - staveX) - 10
    new Formatter()
      .joinVoices([voice1])
      .joinVoices([voice2])
      .format([voice1, voice2], formatWidth)

    stave1.setContext(ctx).draw()
    stave2.setContext(ctx).draw()
    voice1.draw(ctx, stave1)
    voice2.draw(ctx, stave2)

    // Collect beat→x positions from both hands (union, sorted by beat)
    const timings: { beat: number; x: number }[] = []
    let cum = 0
    for (let i = 0; i < rhNotes.length; i++) {
      timings.push({ beat: cum, x: rhNotes[i].getAbsoluteX() })
      cum += rhCard.notes[i].beats
    }
    cum = 0
    for (let i = 0; i < lhNotes.length; i++) {
      const beat = cum
      if (!timings.some(t => Math.abs(t.beat - beat) < 0.01)) {
        timings.push({ beat, x: lhNotes[i].getAbsoluteX() })
      }
      cum += lhCard.notes[i].beats
    }
    timings.sort((a, b) => a.beat - b.beat)
    timingsRef.current = timings

    // Cursor spans from top of stave1 to bottom of stave2
    cursorGeom.current = {
      top:    stave1.getYForLine(0) - 8,
      height: stave2.getYForLine(4) - stave1.getYForLine(0) + 16,
    }

    // Beams — use dur field so the filter works for all time signatures
    const beamable = (notes: StaveNote[], card: RhythmCard) =>
      notes.filter((_, i) => !card.notes[i].rest &&
        (card.notes[i].dur === '8' || card.notes[i].dur === '16'))
    ;[...Beam.generateBeams(beamable(rhNotes, rhCard)),
      ...Beam.generateBeams(beamable(lhNotes, lhCard))]
      .forEach(b => b.setContext(ctx).draw())

  }, [rhCard, lhCard])

  // ── Cursor animation (rAF, no React state) ─────────────────────────────────
  useEffect(() => {
    cancelAnimationFrame(rafRef.current)

    if (!isPlaying) {
      const cursor = cursorRef.current
      if (cursor) cursor.style.display = 'none'
      return
    }

    const tick = () => {
      const cursor = cursorRef.current
      const info   = getPlaybackInfo()
      if (!cursor || !info) { rafRef.current = requestAnimationFrame(tick); return }

      const { ctx, firstBarStart, barDur, beats } = info
      const elapsed = ctx.currentTime - firstBarStart

      // Before first bar starts → show cursor at beginning
      const barElapsed  = elapsed < 0 ? 0 : elapsed % barDur
      const currentBeat = (barElapsed / barDur) * beats

      const ts = timingsRef.current
      if (ts.length === 0) { rafRef.current = requestAnimationFrame(tick); return }

      // Snap cursor to the most recent note onset
      let x = ts[0].x
      for (const t of ts) {
        if (t.beat <= currentBeat + 0.01) x = t.x
        else break
      }

      const { top, height } = cursorGeom.current
      cursor.style.display = 'block'
      cursor.style.left    = `${x - 1}px`
      cursor.style.top     = `${top}px`
      cursor.style.height  = `${height}px`

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(rafRef.current) }
  }, [isPlaying, getPlaybackInfo])

  return (
    <div
      key={flipKey}
      className="grand-staff"
      style={{ width: '100%', lineHeight: 0, position: 'relative' }}
    >
      <div ref={staffRef} style={{ width: '100%' }} />
      <div
        ref={cursorRef}
        style={{
          position:      'absolute',
          width:         '2px',
          background:    'rgba(29, 78, 216, 0.45)',
          borderRadius:  '1px',
          pointerEvents: 'none',
          display:       'none',
        }}
      />
    </div>
  )
}
