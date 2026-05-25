'use client'

import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useInView as framerInView } from 'framer-motion'
import { SectionLabel }  from '@/components/ui/SectionLabel'
import { MANIFESTO_LINES } from '@/lib/constants/content'
import { springLine, staggerLines, springEyebrow } from '@/animations/variants'
import { COLORS } from '@/lib/constants/tokens'
import { cn } from '@/lib/utils/cn'

// Color map uses token — no more text-white/15 shortcut
const COLOR_CLASSES = {
  white:  'text-white',
  orange: 'text-[#FF5A00]',
  // Using inline style for the muted value (token-driven)
  muted:  '',
} as const

export function FormulaSection() {
  const prefersReduced = useReducedMotion()
  const containerRef   = useRef<HTMLDivElement>(null)
  const navHideRef     = useRef(false)
  const inView         = framerInView(containerRef, { amount: 0.3, once: false })

  // Hide nav — the manifesto owns the full screen
  useEffect(() => {
    const nav = document.getElementById('site-nav')
    if (!nav) return
    if (inView && !navHideRef.current) {
      nav.style.transition  = 'opacity 0.4s ease'
      nav.style.opacity     = '0'
      nav.style.pointerEvents = 'none'
      navHideRef.current = true
    } else if (!inView && navHideRef.current) {
      nav.style.opacity       = ''
      nav.style.pointerEvents = ''
      navHideRef.current = false
    }
  }, [inView])

  return (
    <section
      ref={containerRef}
      className="relative bg-black border-b border-[#1A1A1A] overflow-hidden"
      aria-label="1X1 manifesto — We do not replace human ideas, we make them unstoppable"
    >
      {/* Ambient bloom */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 55%, rgba(255,90,0,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-[60px] py-36 pb-48">

        {/* Section label */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <SectionLabel number="04" text="The Formula" />
        </motion.div>

        {/* Manifesto lines — spring physics, each line individually revealed */}
        <motion.div
          variants={staggerLines}
          initial="hidden"
          animate={inView || prefersReduced ? 'visible' : 'hidden'}
          aria-live="off"
        >
          {MANIFESTO_LINES.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h2
                variants={prefersReduced ? undefined : springLine}
                className={cn(
                  'font-display leading-[0.93] tracking-[3px] block',
                  'text-[clamp(52px,9vw,118px)]',
                  line.color !== 'muted' ? COLOR_CLASSES[line.color] : '',
                )}
                // Use token for muted — no Tailwind opacity modifier
                style={
                  line.color === 'muted'
                    ? { color: COLORS.manifMuted }
                    : undefined
                }
              >
                {line.text}
              </motion.h2>
            </div>
          ))}
        </motion.div>

        {/* Closing rule — draws after lines complete */}
        <motion.div
          className="h-px bg-[#FF5A00] origin-left"
          style={{
            boxShadow: '0 0 6px rgba(255,90,0,0.4)',
            marginTop: 40,
          }}
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 1.1, ease: [0.4, 0, 0.2, 1] }}
        />

        {/*
          AUDIT FIX I.08: Supporting copy block removed.
          The manifesto stands alone. Silence after "UNSTOPPABLE."
          is the design. 160px of breathing room follows.
        */}
      </div>
    </section>
  )
}
