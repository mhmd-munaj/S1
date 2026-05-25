'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

import type { XMarkProps } from '@/types'

// ─── Segment geometry ─────────────────────────────────────────────────────
// Each segment is a centered rect (rotated in SVG space around the SVG center
// 36,36). Framer Motion animates ONLY translate + opacity on a parent <g>.
// This prevents the SVG-attribute-transform / Framer-style-transform conflict
// that caused drift in the previous build.

const SEGMENTS = [
  // { angle, originX, originY, staggerIndex }
  // originX/Y = where the segment starts before flying in
  { key: 'tl', angle:  45, ox: -44, oy: -44, idx: 0 },
  { key: 'tr', angle: -45, ox:  44, oy: -44, idx: 1 },
  { key: 'bl', angle: -45, ox: -44, oy:  44, idx: 2 },
  { key: 'br', angle:  45, ox:  44, oy:  44, idx: 3 },
] as const

const STAGGER_S = 0.07   // 70ms between each segment
const RECT_W    = 64     // bar width
const RECT_H    = 10     // bar height
const RECT_X    = 36 - RECT_W / 2   // centered at SVG mid (36)
const RECT_Y    = 36 - RECT_H / 2   // centered at SVG mid (36)

export function XMark({
  size        = 80,
  animate     = true,
  speed       = 'fast',
  interactive = false,
  className,
}: XMarkProps) {
  const prefersReduced = useReducedMotion()
  const [started, setStarted] = useState(!animate || prefersReduced)
  const [ringVisible, setRingVisible] = useState(false)

  const durS = speed === 'fast' ? 0.9 : 1.4

  useEffect(() => {
    if (!animate || prefersReduced) {
      setStarted(true)
      return
    }
    // Trigger segment animation
    setStarted(true)

    // Flash ring after all segments land
    const lastSegDelay = (SEGMENTS.length - 1) * STAGGER_S * 1000
    const t = setTimeout(() => {
      setRingVisible(true)
      setTimeout(() => setRingVisible(false), 400)
    }, lastSegDelay + durS * 1000 + 80)

    return () => clearTimeout(t)
  }, [animate, prefersReduced, durS])

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Completion ring — flashes once when assembly finishes */}
        <circle
          cx="36" cy="36" r="26"
          stroke="#FF5A00"
          strokeWidth="1"
          fill="none"
          style={{
            opacity:         ringVisible ? 0.7 : 0,
            transform:       ringVisible ? 'scale(1.4)' : 'scale(0.9)',
            transformOrigin: '36px 36px',
            transition:      'all 0.45s ease-out',
          }}
        />

        {/* Four diagonal bar segments */}
        {SEGMENTS.map(seg => (
          <motion.g
            key={seg.key}
            // transform-origin set on the GROUP so Framer's translate
            // and SVG's rotate never interfere with each other
            style={{ transformOrigin: '36px 36px' }}
            initial={{ x: seg.ox, y: seg.oy, opacity: 0 }}
            animate={
              started
                ? { x: 0, y: 0, opacity: 1 }
                : { x: seg.ox, y: seg.oy, opacity: 0 }
            }
            transition={{
              delay:    seg.idx * STAGGER_S,
              duration: durS,
              ease:     [0.4, 0, 0.2, 1],
            }}
            whileHover={
              interactive
                ? {
                    x: seg.ox * 0.06,
                    y: seg.oy * 0.06,
                    transition: { duration: 0.25 },
                  }
                : undefined
            }
          >
            {/*
              Rect is pre-centered at SVG origin.
              SVG rotate() is purely visual — Framer never touches it.
            */}
            <rect
              x={RECT_X}
              y={RECT_Y}
              width={RECT_W}
              height={RECT_H}
              rx={1}
              fill="#FF5A00"
              transform={`rotate(${seg.angle}, 36, 36)`}
            />
          </motion.g>
        ))}

        {/* Center connector — arrives last */}
        <motion.rect
          x={36 - 6}
          y={36 - 6}
          width={12}
          height={12}
          rx={1}
          fill="#FF5A00"
          style={{ transformOrigin: '36px 36px' }}
          initial={{ scale: 0, opacity: 0 }}
          animate={started ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{
            delay:    SEGMENTS.length * STAGGER_S + durS * 0.6,
            duration: 0.35,
            ease:     [0.4, 0, 0.2, 1],
          }}
        />
      </svg>
    </div>
  )
}
