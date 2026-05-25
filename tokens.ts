// ─── 1X1 Design Tokens ────────────────────────────────────────────────────
// Single source of truth for all brand values used in JS/TS contexts.

export const COLORS = {
  black:   '#000000',
  orange:  '#FF5A00',
  orangeH: '#FF7830',
  white:   '#FFFFFF',
  s0:  '#000000',
  s1:  '#080808',
  s2:  '#0E0E0E',
  s3:  '#141414',
  s4:  '#1A1A1A',
  s5:  '#222222',
  s6:  '#2A2A2A',
  t1:  '#FFFFFF',
  t2:  '#AAAAAA',
  t3:  '#666666',
  t4:  '#3A3A3A',
  // Manifesto muted — single source, no more text-white/15
  manifMuted: 'rgba(255,255,255,0.14)',
  orangeGlow:  'rgba(255, 90,  0, 0.12)',
  orangeFaint: 'rgba(255, 90,  0, 0.06)',
  orangeMid:   'rgba(255, 90,  0, 0.25)',
} as const

export const EASINGS = {
  mechanical: [0.4, 0, 0.2, 1] as [number, number, number, number],
  easeOut:    [0.0, 0, 0.2, 1] as [number, number, number, number],
  snap:       [0.4, 0, 1.0, 1] as [number, number, number, number],
  gentle:     [0.25, 0.1, 0.25, 1] as [number, number, number, number],
} as const

// Spring configs — use for headline reveals, never for UI state
export const SPRINGS = {
  // Headlines — slight overshoot signals arrival
  headline: { type: 'spring' as const, stiffness: 90, damping: 20, mass: 1 },
  // Manifesto lines — heavier, slower, more gravitas
  manifesto: { type: 'spring' as const, stiffness: 72, damping: 18, mass: 1.2 },
  // CTAs — snappier, responsive
  cta: { type: 'spring' as const, stiffness: 120, damping: 22, mass: 0.8 },
  // Gentle — for subtle elements like eyebrows
  gentle: { type: 'spring' as const, stiffness: 60, damping: 16, mass: 1 },
} as const

export const DURATIONS = {
  instant:    0.1,
  fast:       0.2,
  base:       0.4,
  deliberate: 0.6,
  slow:       0.9,
  cinematic:  1.2,
  ambient:    4.0,
} as const

export const STAGGER = {
  tight:    0.06,
  standard: 0.10,
  line:     0.12,
  loose:    0.18,
} as const

// Hover transition — applied universally for consistency
export const HOVER_TRANSITION = {
  duration: 0.2,
  ease: EASINGS.mechanical,
} as const

// Entry ceremony timing (ms)
export const CEREMONY = {
  voidDuration:   400,   // pure black before X starts
  assemblyStart:  400,   // X begins assembling
  revealStart:    1600,  // content cascades
  scrollUnlock:   1400,  // scroll becomes available
} as const
