import { useEffect, useRef } from 'react'
import { Renderer, Stave, StaveNote, Voice, Beam, Dot, Formatter } from 'vexflow'
import type { RhythmCard } from '../data/patterns'

interface Props {
  rhCard: RhythmCard
  lhCard: RhythmCard
  flipKey: number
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

export function GrandStaffDisplay({ rhCard, lhCard, flipKey }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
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

    // Two staves at fixed y positions
    const staveX = 10
    const staveW = W - 20
    const stave1 = new Stave(staveX, 20, staveW)
    stave1.addClef('percussion').addTimeSignature(`${beats}/${beatValue}`)
    stave1.setStyle({ strokeStyle: INK, fillStyle: INK })

    const stave2 = new Stave(staveX, 120, staveW)
    stave2.addClef('percussion').addTimeSignature(`${beats}/${beatValue}`)
    stave2.setStyle({ strokeStyle: INK, fillStyle: INK })

    // One shared Formatter: join both voices then format together.
    // This guarantees the same tick→pixel mapping for both staves,
    // so notes at the same beat position land at the same x-coordinate.
    const formatWidth = staveW - (stave1.getNoteStartX() - staveX) - 10
    new Formatter()
      .joinVoices([voice1])
      .joinVoices([voice2])
      .format([voice1, voice2], formatWidth)

    stave1.setContext(ctx).draw()
    stave2.setContext(ctx).draw()
    voice1.draw(ctx, stave1)
    voice2.draw(ctx, stave2)

    // Beams drawn after voices
    const beamable = (notes: StaveNote[], card: RhythmCard) =>
      notes.filter((_, i) => !card.notes[i].rest && card.notes[i].beats <= 0.5)

    ;[...Beam.generateBeams(beamable(rhNotes, rhCard)),
      ...Beam.generateBeams(beamable(lhNotes, lhCard))]
      .forEach(b => b.setContext(ctx).draw())

  }, [rhCard, lhCard])

  return (
    <div
      key={flipKey}
      ref={ref}
      className="grand-staff"
      style={{ width: '100%', lineHeight: 0 }}
    />
  )
}
