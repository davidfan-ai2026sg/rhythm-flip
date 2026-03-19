import { useEffect, useRef } from 'react'
import { Renderer, Stave, StaveNote, Voice, Formatter, Beam, Dot } from 'vexflow'
import type { RhythmCard } from '../data/patterns'

interface Props {
  card: RhythmCard
  activeBeat?: number
}

const INK = '#1a1201'

function buildNote(dur: string, dots: number, rest: boolean): StaveNote {
  const vfDur = rest ? `${dur}r` : dur
  // Rests on B/4 for positioning; VexFlow auto-places rest symbols correctly
  const vn = new StaveNote({ keys: ['b/4'], duration: vfDur })
  for (let i = 0; i < dots; i++) {
    vn.addModifier(new Dot(), 0)
  }
  vn.setStyle({ fillStyle: INK, strokeStyle: INK })
  return vn
}

export function NotationDisplay({ card }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.innerHTML = ''

    const W = el.offsetWidth || 580
    const H = 110

    const renderer = new Renderer(el, Renderer.Backends.SVG)
    renderer.resize(W, H)
    const ctx = renderer.getContext()
    ctx.setFont('Arial', 10)

    const [beatsPerMeasure, beatValue] = card.timeSig

    const stave = new Stave(10, 8, W - 20)
    stave.setStyle({ strokeStyle: INK, fillStyle: INK })
    stave.addClef('percussion').addTimeSignature(`${beatsPerMeasure}/${beatValue}`)
    stave.setContext(ctx).draw()

    const vfNotes = card.notes.map(n => buildNote(n.dur, n.dots, n.rest))

    // Only beam non-rest eighth-or-shorter notes
    const beamableNotes = vfNotes.filter((_, i) => !card.notes[i].rest && card.notes[i].beats <= 0.5)
    const beams = Beam.generateBeams(beamableNotes)

    const voice = new Voice({ numBeats: beatsPerMeasure, beatValue })
    voice.setStrict(false)
    voice.addTickables(vfNotes)

    new Formatter().joinVoices([voice]).format([voice], W - 130)
    voice.draw(ctx, stave)
    beams.forEach(b => b.setContext(ctx).draw())

  }, [card])

  return <div ref={ref} style={{ width: '100%', lineHeight: 0 }} />
}
