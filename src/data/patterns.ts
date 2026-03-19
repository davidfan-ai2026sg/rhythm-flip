export interface PatternNote {
  dur: 'w' | 'h' | 'q' | '8'
  dots: 0 | 1
  beats: number
  rest: boolean
}

export interface RhythmCard {
  id: string
  level: 'beginner' | 'intermediate' | 'advanced'
  timeSig: [number, number]
  label: string
  notes: PatternNote[]
}

// ── Note constructors ────────────────────────────────────────────────────────
const q  = (rest = false): PatternNote => ({ dur: 'q', dots: 0, beats: 1,   rest })
const h  = (rest = false): PatternNote => ({ dur: 'h', dots: 0, beats: 2,   rest })
const w  = (rest = false): PatternNote => ({ dur: 'w', dots: 0, beats: 4,   rest })
const hd = ():             PatternNote => ({ dur: 'h', dots: 1, beats: 3,   rest: false })
const qd = ():             PatternNote => ({ dur: 'q', dots: 1, beats: 1.5, rest: false })
const e  = (rest = false): PatternNote => ({ dur: '8', dots: 0, beats: 0.5, rest })

// ── 4/4 Patterns ─────────────────────────────────────────────────────────────
export const PATTERNS_44: RhythmCard[] = [

  // BEGINNER
  { id: 'B1', level: 'beginner', timeSig: [4, 4], label: 'Four Quarters',
    notes: [q(), q(), q(), q()] },
  { id: 'B2', level: 'beginner', timeSig: [4, 4], label: 'Two Halves',
    notes: [h(), h()] },
  { id: 'B3', level: 'beginner', timeSig: [4, 4], label: 'Half · Two Quarters',
    notes: [h(), q(), q()] },
  { id: 'B4', level: 'beginner', timeSig: [4, 4], label: 'Two Quarters · Half',
    notes: [q(), q(), h()] },
  { id: 'B5', level: 'beginner', timeSig: [4, 4], label: 'Whole',
    notes: [w()] },
  { id: 'B6', level: 'beginner', timeSig: [4, 4], label: 'Quarter · Half · Quarter',
    notes: [q(), h(), q()] },

  // INTERMEDIATE
  { id: 'I1', level: 'intermediate', timeSig: [4, 4], label: 'Two Eighths · Three Quarters',
    notes: [e(), e(), q(), q(), q()] },
  { id: 'I2', level: 'intermediate', timeSig: [4, 4], label: 'Quarter · Two Eighths · Two Quarters',
    notes: [q(), e(), e(), q(), q()] },
  { id: 'I3', level: 'intermediate', timeSig: [4, 4], label: 'Two Quarters · Two Eighths · Quarter',
    notes: [q(), q(), e(), e(), q()] },
  { id: 'I4', level: 'intermediate', timeSig: [4, 4], label: 'Three Quarters · Two Eighths',
    notes: [q(), q(), q(), e(), e()] },
  { id: 'I5', level: 'intermediate', timeSig: [4, 4], label: 'Dotted Half · Quarter',
    notes: [hd(), q()] },
  { id: 'I6', level: 'intermediate', timeSig: [4, 4], label: 'Quarter · Dotted Half',
    notes: [q(), hd()] },
  { id: 'I7', level: 'intermediate', timeSig: [4, 4], label: 'Four Eighths · Half',
    notes: [e(), e(), e(), e(), h()] },
  { id: 'I8', level: 'intermediate', timeSig: [4, 4], label: 'Half · Two Eighths · Quarter',
    notes: [h(), e(), e(), q()] },
  { id: 'I9', level: 'intermediate', timeSig: [4, 4], label: 'Half · Quarter Rest · Quarter',
    notes: [h(), q(true), q()] },
  { id: 'I10', level: 'intermediate', timeSig: [4, 4], label: 'Quarter Rest · Half · Quarter',
    notes: [q(true), h(), q()] },

  // ADVANCED
  { id: 'A1', level: 'advanced', timeSig: [4, 4], label: 'Dotted Quarter · Eighth · Two Quarters',
    notes: [qd(), e(), q(), q()] },
  { id: 'A2', level: 'advanced', timeSig: [4, 4], label: 'Quarter · Dotted Quarter · Eighth · Quarter',
    notes: [q(), qd(), e(), q()] },
  { id: 'A3', level: 'advanced', timeSig: [4, 4], label: 'Two Quarters · Dotted Quarter · Eighth',
    notes: [q(), q(), qd(), e()] },
  { id: 'A4', level: 'advanced', timeSig: [4, 4], label: 'Eight Eighths',
    notes: [e(), e(), e(), e(), e(), e(), e(), e()] },
  { id: 'A5', level: 'advanced', timeSig: [4, 4], label: 'Quarter · Four Eighths · Quarter',
    notes: [q(), e(), e(), e(), e(), q()] },
  { id: 'A6', level: 'advanced', timeSig: [4, 4], label: 'Dotted Half · Quarter Rest',
    notes: [hd(), q(true)] },
  { id: 'A7', level: 'advanced', timeSig: [4, 4], label: 'Two Dotted Quarter Pairs',
    notes: [qd(), e(), qd(), e()] },
  { id: 'A8', level: 'advanced', timeSig: [4, 4], label: 'Eighth Rest · Dotted Quarter · Eighth · Quarter',
    notes: [e(true), qd(), e(), q()] },
  { id: 'A9', level: 'advanced', timeSig: [4, 4], label: 'Half · Dotted Quarter · Eighth',
    notes: [h(), qd(), e()] },
]

// ── 3/4 Patterns ─────────────────────────────────────────────────────────────
export const PATTERNS_34: RhythmCard[] = [

  // BEGINNER
  { id: '3B1', level: 'beginner', timeSig: [3, 4], label: 'Three Quarters',
    notes: [q(), q(), q()] },
  { id: '3B2', level: 'beginner', timeSig: [3, 4], label: 'Dotted Half',
    notes: [hd()] },
  { id: '3B3', level: 'beginner', timeSig: [3, 4], label: 'Half · Quarter',
    notes: [h(), q()] },
  { id: '3B4', level: 'beginner', timeSig: [3, 4], label: 'Quarter · Half',
    notes: [q(), h()] },

  // INTERMEDIATE
  { id: '3I1', level: 'intermediate', timeSig: [3, 4], label: 'Two Eighths · Two Quarters',
    notes: [e(), e(), q(), q()] },
  { id: '3I2', level: 'intermediate', timeSig: [3, 4], label: 'Quarter · Two Eighths · Quarter',
    notes: [q(), e(), e(), q()] },
  { id: '3I3', level: 'intermediate', timeSig: [3, 4], label: 'Two Quarters · Two Eighths',
    notes: [q(), q(), e(), e()] },
  { id: '3I4', level: 'intermediate', timeSig: [3, 4], label: 'Four Eighths · Quarter',
    notes: [e(), e(), e(), e(), q()] },
  { id: '3I5', level: 'intermediate', timeSig: [3, 4], label: 'Half · Two Eighths',
    notes: [h(), e(), e()] },
  { id: '3I6', level: 'intermediate', timeSig: [3, 4], label: 'Quarter Rest · Half',
    notes: [q(true), h()] },

  // ADVANCED
  { id: '3A1', level: 'advanced', timeSig: [3, 4], label: 'Dotted Quarter · Eighth · Quarter',
    notes: [qd(), e(), q()] },
  { id: '3A2', level: 'advanced', timeSig: [3, 4], label: 'Quarter · Dotted Quarter · Eighth',
    notes: [q(), qd(), e()] },
  { id: '3A3', level: 'advanced', timeSig: [3, 4], label: 'Six Eighths',
    notes: [e(), e(), e(), e(), e(), e()] },
  { id: '3A4', level: 'advanced', timeSig: [3, 4], label: 'Eighth Rest · Quarter · Dotted Quarter · Eighth',
    notes: [e(true), q(), qd(), e()] },
]
