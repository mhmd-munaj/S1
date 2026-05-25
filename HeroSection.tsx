'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { XMark }   from '@/components/ui/XMark'
import { Button }  from '@/components/ui/Button'
import {
  springReveal,
  springEyebrow,
  springCTA,
  fadeIn,
  staggerContainer,
} from '@/animations/variants'
import { CEREMONY } from '@/lib/constants/tokens'

// ─── Entry phases ─────────────────────────────────────────────────────────
// void       → pure black, scroll locked
// assembly   → X assembles, wordmark ghost appears
// reveal     → content cascades in, scroll unlocks

type Phase = 'void' | 'assembly' | 'reveal'

export function HeroSection() {
  const prefersReduced                  = useReducedMotion()
  const [phase, setPhase]               = useState<Phase>('void')
  const progressRef                     = useRef<HTMLDivElement>(null)
  const hasRun                          = useRef(false)

  // ── Entry ceremony ────────────────────────────────────────────────────
  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true

    if (prefersReduced) {
      setPhase('reveal')
      return
    }

    const t1 = setTimeout(() => setPhase('assembly'), CEREMONY.voidDuration)
    const t2 = setTimeout(() => setPhase('reveal'),   CEREMONY.revealStart)

    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [prefersReduced])

  // ── Scroll lock during ceremony ───────────────────────────────────────
  useEffect(() => {
    if (phase === 'reveal') {
      document.body.style.overflow = ''
    } else {
      document.body.style.overflow = 'hidden'
    }
    return () => { document.body.style.overflow = '' }
  }, [phase])

  // ── Scroll progress thread ────────────────────────────────────────────
  useEffect(() => {
    if (typeof window === 'undefined') return
    let ticking = false

    const update = () => {
      const scrolled = window.scrollY
      const total    = document.documentElement.scrollHeight - window.innerHeight
      const pct      = total > 0 ? (scrolled / total) * 100 : 0
      if (progressRef.current) {
        progressRef.current.style.height = `${pct}%`
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const inReveal = phase === 'reveal'

  return (
    <section
      className="relative min-h-screen bg-black flex items-center overflow-hidden"
      aria-label="1X1 — Human Identity × Artificial Intelligence"
    >
      {/* ── Scroll progress thread ── */}
      <div className="fixed left-0 top-0 w-[2px] h-full bg-[#0D0D0D] z-50 pointer-events-none">
        <div
          ref={progressRef}
          className="w-[2px] bg-[#FF5A00] transition-none"
          style={{ height: '0%', boxShadow: '0 0 8px rgba(255,90,0,0.5)' }}
          aria-hidden="true"
        />
      </div>

      {/* ── Ambient grid — reveals during assembly ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase !== 'void' ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          opacity: 0.02,
        }}
      />

      {/* ── Orange bloom — expands during reveal ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: inReveal ? 1 : 0 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 38% 52%, rgba(255,90,0,0.08) 0%, transparent 70%)',
        }}
      />

      {/* ── Center: XMark during void + assembly ── */}
      <AnimatePresence>
        {phase !== 'reveal' && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-8"
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.5 } }}
            aria-hidden="true"
          >
            <XMark
              size={120}
              animate={phase === 'assembly'}
              speed="fast"
              interactive={false}
            />
            {/* Ghost wordmark — faint, appears after X lands */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'assembly' ? 1 : 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="font-mono text-[10px] tracking-[8px] text-white/10 uppercase"
            >
              1 X 1
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main content — only in reveal phase ── */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-[60px] py-32">
        <div className="flex items-center justify-between gap-16">

          {/* LEFT — Content column */}
          <motion.div
            className="flex-1 max-w-[680px]"
            variants={staggerContainer}
            initial="hidden"
            animate={inReveal ? 'visible' : 'hidden'}
          >
            {/* Eyebrow */}
            <motion.div
              variants={springEyebrow}
              className="flex items-center gap-4 mb-10"
            >
              <span className="w-6 h-px bg-[#FF5A00]" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[5px] text-[#FF5A00] uppercase">
                Premium Creative Intelligence
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={springReveal}
              className="font-display leading-[0.92] tracking-[-1px] text-white mb-6"
              style={{ fontSize: 'clamp(64px, 9vw, 120px)' }}
              aria-label="Human Identity times Artificial Intelligence"
            >
              Human Identity
              <br />
              <span className="text-[#FF5A00]">×</span> Artificial
              <br />
              Intelligence
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={springReveal}
              className="font-sans text-[20px] font-light leading-[1.55] text-[#AAA] mb-4 max-w-[480px]"
            >
              We don't replace human thinking.{' '}
              <span className="text-white font-normal">We multiply it.</span>
            </motion.p>

            {/* Body — one sentence, as per audit I.07 */}
            <motion.p
              variants={fadeIn}
              className="font-sans text-[14px] font-light leading-[1.9] text-[#555] max-w-[420px] mb-12"
            >
              Every idea we touch moves faster and reaches further.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={springCTA}
              className="flex items-center gap-8"
            >
              <Button
                variant="primary"
                label="Enter 1X1 →"
                href="/enter"
                arrowExpand
              />
              <Button
                variant="text"
                label="View Work"
                href="/work"
              />
            </motion.div>
          </motion.div>

          {/* RIGHT — Ambient signal indicator */}
          <motion.div
            className="flex-shrink-0 hidden lg:flex flex-col items-center gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: inReveal ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {/* Concentric rings — moved to CSS animation, off Framer */}
            <div className="relative w-[180px] h-[180px] flex items-center justify-center">
              {([160, 112, 68] as const).map((s, i) => (
                <div
                  key={s}
                  className="absolute rounded-full border border-[#FF5A00]"
                  style={{
                    width:  s,
                    height: s,
                    opacity: 0.05 + i * 0.04,
                    animation: `ring-pulse ${4 + i * 1.2}s ease-in-out infinite ${i * 0.8}s`,
                  }}
                  aria-hidden="true"
                />
              ))}
              {/* Core dot */}
              <div
                className="w-2 h-2 rounded-full bg-[#FF5A00]"
                style={{
                  boxShadow: '0 0 16px rgba(255,90,0,0.8), 0 0 32px rgba(255,90,0,0.25)',
                  animation: 'ring-pulse 4s ease-in-out infinite',
                }}
                aria-hidden="true"
              />
            </div>

            <p className="font-mono text-[9px] tracking-[3px] text-[#2A2A2A] uppercase">
              Human <span className="text-[#FF5A00]">×</span> AI
            </p>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: inReveal ? 1 : 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          aria-hidden="true"
        >
          <div
            className="w-px bg-[#FF5A00]"
            style={{
              boxShadow: '0 0 8px rgba(255,90,0,0.4)',
              animation: 'scroll-drop 2.2s ease-in-out infinite',
            }}
          />
          <span className="font-mono text-[9px] tracking-[3px] text-[#2A2A2A] uppercase">
            Scroll
          </span>
        </motion.div>
      </div>
    </section>
  )
}
