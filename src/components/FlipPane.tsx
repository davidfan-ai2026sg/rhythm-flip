import { useCallback } from 'react'
import type { RhythmCard } from '../data/patterns'

const LEVEL_LABEL: Record<string, string> = {
  beginner:     'Beginner',
  intermediate: 'Intermediate',
  advanced:     'Advanced',
}

interface Props {
  label: string
  accentColor: string
  cards: RhythmCard[]
  index: number
  onIndexChange: (idx: number) => void
  onFlip: () => void   // notify parent to re-animate grand staff
}

export function FlipPane({ label, accentColor, cards, index, onIndexChange, onFlip }: Props) {
  const go = useCallback((delta: number) => {
    onIndexChange((index + delta + cards.length) % cards.length)
    onFlip()
  }, [index, cards.length, onIndexChange, onFlip])

  const shuffle = useCallback(() => {
    let next: number
    do { next = Math.floor(Math.random() * cards.length) }
    while (next === index && cards.length > 1)
    onIndexChange(next)
    onFlip()
  }, [index, cards.length, onIndexChange, onFlip])

  const card = cards[index]

  return (
    <div className="flip-pane">
      <div className="flip-pane-header">
        <div className="notation-label">
          <span className="dot" style={{ background: accentColor }} />
          <span>{label}</span>
          <span className="level-badge" style={{ borderColor: accentColor, color: accentColor }}>
            {LEVEL_LABEL[card.level]}
          </span>
          <span className="flip-card-label">{card.label}</span>
        </div>

        <div className="flip-nav">
          <button className="btn-ghost btn-sm" onClick={() => go(-1)} title="Previous">‹</button>
          <span className="flip-counter">{index + 1} / {cards.length}</span>
          <button className="btn-ghost btn-sm" onClick={() => go(1)}  title="Next">›</button>
          <button className="btn-ghost btn-sm" onClick={shuffle} title="Random">⇄</button>
        </div>
      </div>
    </div>
  )
}
