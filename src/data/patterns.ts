export interface PatternNote {
  dur: 'w' | 'h' | 'q' | '8' | '16'
  dots: 0 | 1
  beats: number    // in beat-value units: quarter notes for 4/4 & 3/4, eighth notes for 6/8
  rest: boolean
}

export interface RhythmCard {
  id: string
  level: 'beginner' | 'intermediate' | 'advanced'
  timeSig: [number, number]
  label: string
  notes: PatternNote[]
}

// ── 4/4 & 3/4 constructors (beats = quarter notes) ───────────────────────────
const q  = (rest = false): PatternNote => ({ dur: 'q',  dots: 0, beats: 1,    rest })
const h  = (rest = false): PatternNote => ({ dur: 'h',  dots: 0, beats: 2,    rest })
const w  = (rest = false): PatternNote => ({ dur: 'w',  dots: 0, beats: 4,    rest })
const hd = ():             PatternNote => ({ dur: 'h',  dots: 1, beats: 3,    rest: false })
const qd = ():             PatternNote => ({ dur: 'q',  dots: 1, beats: 1.5,  rest: false })
const e  = (rest = false): PatternNote => ({ dur: '8',  dots: 0, beats: 0.5,  rest })
const ed = ():             PatternNote => ({ dur: '8',  dots: 1, beats: 0.75, rest: false })
const s  = (rest = false): PatternNote => ({ dur: '16', dots: 0, beats: 0.25, rest })

// ── 6/8 constructors (beats = eighth notes) ───────────────────────────────────
const e6  = (rest = false): PatternNote => ({ dur: '8',  dots: 0, beats: 1,   rest })
const q6  = (rest = false): PatternNote => ({ dur: 'q',  dots: 0, beats: 2,   rest })
const qd6 = ():             PatternNote => ({ dur: 'q',  dots: 1, beats: 3,   rest: false })
const hd6 = ():             PatternNote => ({ dur: 'h',  dots: 1, beats: 6,   rest: false })
const ed6 = ():             PatternNote => ({ dur: '8',  dots: 1, beats: 1.5, rest: false })
const s6  = (rest = false): PatternNote => ({ dur: '16', dots: 0, beats: 0.5, rest })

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
  { id: 'A7', level: 'advanced', timeSig: [4, 4], label: 'Two Dotted-Quarter Pairs',
    notes: [qd(), e(), qd(), e()] },
  { id: 'A8', level: 'advanced', timeSig: [4, 4], label: 'Eighth Rest · Dotted Quarter · Eighth · Quarter',
    notes: [e(true), qd(), e(), q()] },
  { id: 'A9', level: 'advanced', timeSig: [4, 4], label: 'Half · Dotted Quarter · Eighth',
    notes: [h(), qd(), e()] },

  // ADVANCED — sixteenth notes
  { id: 'A10', level: 'advanced', timeSig: [4, 4], label: 'Four Sixteenths · Quarter · Half',
    notes: [s(), s(), s(), s(), q(), h()] },
  { id: 'A11', level: 'advanced', timeSig: [4, 4], label: 'Half · Four Sixteenths · Quarter',
    notes: [h(), s(), s(), s(), s(), q()] },
  { id: 'A12', level: 'advanced', timeSig: [4, 4], label: 'Two Dotted-Eighth Pairs · Half',
    notes: [ed(), s(), ed(), s(), h()] },
  { id: 'A13', level: 'advanced', timeSig: [4, 4], label: 'Eight Sixteenths · Half',
    notes: [s(), s(), s(), s(), s(), s(), s(), s(), h()] },
  { id: 'A14', level: 'advanced', timeSig: [4, 4], label: 'Two Quarters · Two Dotted-Eighth Pairs',
    notes: [q(), q(), ed(), s(), ed(), s()] },
  { id: 'A15', level: 'advanced', timeSig: [4, 4], label: 'Dotted Quarter · Eighth · Four Sixteenths · Quarter',
    notes: [qd(), e(), s(), s(), s(), s(), q()] },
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

  // ADVANCED — sixteenth notes
  { id: '3A5', level: 'advanced', timeSig: [3, 4], label: 'Four Sixteenths · Two Quarters',
    notes: [s(), s(), s(), s(), q(), q()] },
  { id: '3A6', level: 'advanced', timeSig: [3, 4], label: 'Quarter · Four Sixteenths · Quarter',
    notes: [q(), s(), s(), s(), s(), q()] },
  { id: '3A7', level: 'advanced', timeSig: [3, 4], label: 'Two Quarters · Four Sixteenths',
    notes: [q(), q(), s(), s(), s(), s()] },
  { id: '3A8', level: 'advanced', timeSig: [3, 4], label: 'Dotted Eighth · Sixteenth · Two Quarters',
    notes: [ed(), s(), q(), q()] },
  { id: '3A9', level: 'advanced', timeSig: [3, 4], label: 'Quarter · Dotted Eighth · Sixteenth · Quarter',
    notes: [q(), ed(), s(), q()] },
  { id: '3A10', level: 'advanced', timeSig: [3, 4], label: 'Two Dotted-Eighth Pairs · Quarter',
    notes: [ed(), s(), ed(), s(), q()] },
  { id: '3A11', level: 'advanced', timeSig: [3, 4], label: 'Quarter · Two Dotted-Eighth Pairs',
    notes: [q(), ed(), s(), ed(), s()] },
  { id: '3A12', level: 'advanced', timeSig: [3, 4], label: 'Eight Sixteenths · Quarter',
    notes: [s(), s(), s(), s(), s(), s(), s(), s(), q()] },
]

// ── 6/8 Patterns ─────────────────────────────────────────────────────────────
// beats counts EIGHTH notes; barDur = 6 × (60/bpm × 4/8) = 3 × 60/bpm
export const PATTERNS_68: RhythmCard[] = [

  // BEGINNER
  { id: '6B1', level: 'beginner', timeSig: [6, 8], label: 'Two Dotted Quarters',
    notes: [qd6(), qd6()] },
  { id: '6B2', level: 'beginner', timeSig: [6, 8], label: 'Dotted Half',
    notes: [hd6()] },
  { id: '6B3', level: 'beginner', timeSig: [6, 8], label: 'Three Eighths · Dotted Quarter',
    notes: [e6(), e6(), e6(), qd6()] },
  { id: '6B4', level: 'beginner', timeSig: [6, 8], label: 'Dotted Quarter · Three Eighths',
    notes: [qd6(), e6(), e6(), e6()] },

  // INTERMEDIATE
  { id: '6I1', level: 'intermediate', timeSig: [6, 8], label: 'Six Eighths',
    notes: [e6(), e6(), e6(), e6(), e6(), e6()] },
  { id: '6I2', level: 'intermediate', timeSig: [6, 8], label: 'Two Quarter-Eighth Pairs',
    notes: [q6(), e6(), q6(), e6()] },
  { id: '6I3', level: 'intermediate', timeSig: [6, 8], label: 'Two Eighth-Quarter Pairs',
    notes: [e6(), q6(), e6(), q6()] },
  { id: '6I4', level: 'intermediate', timeSig: [6, 8], label: 'Dotted Quarter · Quarter · Eighth',
    notes: [qd6(), q6(), e6()] },
  { id: '6I5', level: 'intermediate', timeSig: [6, 8], label: 'Eighth Rest · Two Eighths · Dotted Quarter',
    notes: [e6(true), e6(), e6(), qd6()] },
  { id: '6I6', level: 'intermediate', timeSig: [6, 8], label: 'Quarter · Eighth Rest · Three Eighths',
    notes: [q6(), e6(true), e6(), e6(), e6()] },

  // ADVANCED
  { id: '6A1', level: 'advanced', timeSig: [6, 8], label: 'Two Dotted-Eighth Pairs · Quarter',
    notes: [ed6(), s6(), ed6(), s6(), q6()] },
  { id: '6A2', level: 'advanced', timeSig: [6, 8], label: 'Quarter · Four Sixteenths · Quarter',
    notes: [q6(), s6(), s6(), s6(), s6(), q6()] },
  { id: '6A3', level: 'advanced', timeSig: [6, 8], label: 'Two Eighths · Dotted-Eighth Pair · Quarter',
    notes: [e6(), e6(), ed6(), s6(), q6()] },
  { id: '6A4', level: 'advanced', timeSig: [6, 8], label: 'Quarter Rest · Eighth · Dotted Quarter',
    notes: [q6(true), e6(), qd6()] },
]
