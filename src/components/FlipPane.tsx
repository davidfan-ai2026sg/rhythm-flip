import { useState, useCallback } from 'react'
import { NotationDisplay } from './NotationDisplay'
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
}

export function FlipPane({ label, accentColor, cards, index, onIndexChange }: Props) {
  const [flipKey, setFlipKey] = useState(0)

  const go = useCallback((delta: number) => {
    onIndexChange((index + delta + cards.length) % cards.length)
    setFlipKey(k => k + 1)
  }, [index, cards.length, onIndexChange])

  const shuffle = useCallback(() => {
    let next: number
    do { next = Math.floor(Math.random() * cards.length) }
    while (next === index && cards.length > 1)
    onIndexChange(next)
    setFlipKey(k => k + 1)
  }, [index, cards.length, onIndexChange])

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
        </div>

        <div className="flip-nav">
          <button className="btn-ghost btn-sm" onClick={() => go(-1)} title="Previous">‹</button>
          <span className="flip-counter">{index + 1} / {cards.length}</span>
          <button className="btn-ghost btn-sm" onClick={() => go(1)}  title="Next">›</button>
          <button className="btn-ghost btn-sm" onClick={shuffle} title="Random pattern">⇄</button>
        </div>
      </div>

      <div className="flip-notation" key={flipKey}>
        <NotationDisplay card={card} />
      </div>

      <div className="flip-card-label">{card.label}</div>
    </div>
  )
}
