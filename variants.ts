import type { Variants, Transition } from 'framer-motion'
import { EASINGS, DURATIONS, STAGGER, SPRINGS, HOVER_TRANSITION } from '@/lib/constants/tokens'

// ─── Base transitions ──────────────────────────────────────────────────────

export const t_mechanical: Transition = {
  duration: DURATIONS.slow,
  ease: EASINGS.mechanical,
}

export const t_easeOut: Transition = {
  duration: DURATIONS.deliberate,
  ease: EASINGS.easeOut,
}

export const t_fast: Transition = HOVER_TRANSITION

// ─── Cubic reveals (UI state, nav, buttons) ───────────────────────────────

export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: DURATIONS.deliberate, ease: EASINGS.easeOut },
  },
}

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATIONS.deliberate, ease: EASINGS.gentle },
  },
}

export const slideLeft: Variants = {
  hidden:  { opacity: 0, x: -24 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: DURATIONS.deliberate, ease: EASINGS.mechanical },
  },
}

export const slideRight: Variants = {
  hidden:  { opacity: 0, x: 24 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: DURATIONS.deliberate, ease: EASINGS.mechanical },
  },
}

export const scaleReveal: Variants = {
  hidden:  { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1, scale: 1,
    transition: { duration: DURATIONS.slow, ease: EASINGS.mechanical },
  },
}

// ─── Spring reveals (headlines, manifesto, hero) ──────────────────────────
// These have a slight overshoot — content arrives, not just appears.

export const springReveal: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: {
    opacity: 1, y: 0,
    transition: SPRINGS.headline,
  },
}

export const springLine: Variants = {
  hidden:  { opacity: 0, y: 52 },
  visible: {
    opacity: 1, y: 0,
    transition: SPRINGS.manifesto,
  },
}

export const springCTA: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: SPRINGS.cta,
  },
}

export const springEyebrow: Variants = {
  hidden:  { opacity: 0, x: -16 },
  visible: {
    opacity: 1, x: 0,
    transition: SPRINGS.gentle,
  },
}

// ─── Line reveal — used in manifesto ─────────────────────────────────────
// Kept for backward compat; springLine preferred for new code

export const lineReveal: Variants = springLine

// ─── Stagger containers ───────────────────────────────────────────────────

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.standard,
      delayChildren:   0.05,
    },
  },
}

export const staggerContainerTight: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.tight,
      delayChildren:   0,
    },
  },
}

export const staggerLines: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.line,
      delayChildren:   0.1,
    },
  },
}

// ─── Page transitions ─────────────────────────────────────────────────────

export const pageEnter: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATIONS.deliberate, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: DURATIONS.base },
  },
}

// ─── Interactive hover variants ───────────────────────────────────────────

export const hoverLift = { y: -2,     transition: t_fast }
export const hoverScale = { scale: 1.01, transition: t_fast }
export const tapPress   = {
  scale: 0.98,
  transition: { duration: 0.1, ease: EASINGS.snap },
}

// ─── X mark segment variants ─────────────────────────────────────────────
// Fixed: rotation stays in SVG, Framer only handles translate + opacity.
// transform-origin managed via style prop on parent <motion.g>.

export const xSegmentVariant = (
  originX: number,
  originY: number,
  delayS:  number
): Variants => ({
  hidden: {
    opacity: 0,
    x: originX,
    y: originY,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      delay:    delayS,
      duration: DURATIONS.slow,
      ease:     EASINGS.mechanical,
    },
  },
  // Keep old name for backward compat
  ...({} as object),
})

// Legacy export name — new code should use xSegmentVariant
export const xSegmentVariants = xSegmentVariant

// ─── Nav variants ────────────────────────────────────────────────────────

export const navVariants: Variants = {
  transparent: {
    backgroundColor:  'rgba(0,0,0,0)',
    borderBottomColor:'rgba(26,26,26,0)',
    backdropFilter:   'blur(0px)',
  },
  solid: {
    backgroundColor:  'rgba(0,0,0,0.92)',
    borderBottomColor:'rgba(26,26,26,1)',
    backdropFilter:   'blur(12px)',
  },
}

// ─── Object image ─────────────────────────────────────────────────────────

export const objectImageVariants: Variants = {
  hidden:  { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 0.72,   // raised from 0.82 — more visible
    scale: 1,
    transition: { duration: DURATIONS.slow, ease: EASINGS.easeOut },
  },
  hover: {
    opacity: 0.95,
    scale:   1.01,
    transition: { duration: DURATIONS.base, ease: EASINGS.gentle },
  },
}

// ─── Capability row ───────────────────────────────────────────────────────

export const capRowVariants: Variants = {
  idle:  { borderTopColor: '#1A1A1A' },
  hover: { borderTopColor: '#2A2A2A', transition: t_fast },
}
