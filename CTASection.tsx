'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from '@/lib/hooks/useInView'
import { XMark }    from '@/components/ui/XMark'
import { springReveal, springCTA, fadeIn } from '@/animations/variants'

// ── Monogram Pattern ───────────────────────────────────────────────────────
// Canvas-drawn X repeat. Drawn once, redrawn on resize via ResizeObserver.

function MonogramPattern() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const draw = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = 'rgba(255, 90, 0, 0.1)'
      ctx.lineWidth   = 0.8

      const spacing = 44
      const size    = 8

      for (let x = spacing / 2; x < canvas.width + spacing; x += spacing) {
        for (let y = spacing / 2; y < canvas.height + spacing; y += spacing) {
          ctx.beginPath()
          ctx.moveTo(x - size / 2, y - size / 2)
          ctx.lineTo(x + size / 2, y + size / 2)
          ctx.moveTo(x + size / 2, y - size / 2)
          ctx.lineTo(x - size / 2, y + size / 2)
          ctx.stroke()
        }
      }
    }

    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

// ── Tension Sequence ───────────────────────────────────────────────────────
// Per audit I.09: X assembles → silence → headline → subhead → buttons.
// The visitor earns the CTA after waiting for it.

type CTAStage = 0 | 1 | 2 | 3 | 4

const STAGE_DELAYS_MS: Record<number, number> = {
  1: 0,     // X starts assembling
  2: 2100,  // headline (after X finishes at ~1.4s + 700ms silence)
  3: 2750,  // subhead
  4: 3400,  // buttons
}

export function CTASection() {
  const prefersReduced           = useReducedMotion()
  const [stage, setStage]        = useState<CTAStage>(0)
  const { ref, inView }          = useInView<HTMLDivElement>({ threshold: 0.4, once: true })
  const timersRef                = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    if (!inView) return

    if (prefersReduced) {
      setStage(4)
      return
    }

    // Clear any existing timers (safety)
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    ;([1, 2, 3, 4] as CTAStage[]).forEach(s => {
      timersRef.current.push(
        setTimeout(() => setStage(s), STAGE_DELAYS_MS[s])
      )
    })

    return () => timersRef.current.forEach(clearTimeout)
  }, [inView, prefersReduced])

  return (
    <section
      ref={ref}
      className="relative bg-black overflow-hidden min-h-screen flex items-center justify-center"
      aria-labelledby="cta-heading"
    >
      {/* Pattern */}
      {!prefersReduced && <MonogramPattern />}

      {/* Central bloom */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= 2 ? 1 : 0 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        style={{
          background:
            'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(255,90,0,0.09) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-[60px] py-32 text-center">
        <div className="flex flex-col items-center">

          {/* X mark — slow, ceremonial */}
          <div className="mb-14" aria-hidden="true">
            <XMark
              size={56}
              animate={stage >= 1}
              speed="slow"
              interactive={false}
            />
          </div>

          {/* Headline */}
          <motion.h2
            id="cta-heading"
            className="font-display text-white leading-[0.92] tracking-[3px] mb-6"
            style={{ fontSize: 'clamp(52px, 8vw, 100px)' }}
            initial={{ opacity: 0, y: 32 }}
            animate={stage >= 2 ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            READY TO<br />
            <span className="text-[#FF5A00]">MOVE FASTER?</span>
          </motion.h2>

          {/* Sub-headline */}
          <motion.p
            className="font-sans text-[18px] font-light leading-[1.6] text-[#AAA] max-w-[440px] mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={stage >= 3 ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80, damping: 22 }}
          >
            The world of 1X1 is open.
            <br />The only question is whether you are.
          </motion.p>

          {/* Body */}
          <motion.p
            className="font-sans text-[13px] font-light leading-[1.9] text-[#3A3A3A] max-w-[400px] mb-16"
            initial={{ opacity: 0 }}
            animate={stage >= 3 ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            You've seen the philosophy. You've seen the work.
            If you're building something that deserves to move faster — we should talk.
          </motion.p>

          {/* CTAs — audit I.09: no form here, two paths only */}
          <motion.div
            className="flex flex-col items-center gap-3 w-full max-w-[360px]"
            initial={{ opacity: 0, y: 16 }}
            animate={stage >= 4 ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 90, damping: 22 }}
          >
            {/* Primary */}
            <a
              href="/enter"
              className="flex flex-col items-center justify-center w-full py-5 px-10 bg-[#FF5A00] hover:bg-[#FF7830] transition-colors duration-200 group"
              aria-label="Enter the 1X1 system and begin a project"
            >
              <span className="font-display text-[26px] tracking-[4px] text-black">
                Enter The System →
              </span>
              <span className="font-mono text-[9px] tracking-[3px] text-black/45 uppercase mt-1">
                For those ready to begin
              </span>
            </a>

            {/* Secondary */}
            <a
              href="/work"
              className="flex flex-col items-center justify-center w-full py-5 px-10 bg-transparent border border-[#1A1A1A] hover:border-[#2A2A2A] hover:bg-[#080808] transition-all duration-200"
              aria-label="View the 1X1 case studies"
            >
              <span className="font-display text-[26px] tracking-[4px] text-white">
                View The Work →
              </span>
              <span className="font-mono text-[9px] tracking-[3px] text-[#2A2A2A] uppercase mt-1">
                For those still deciding
              </span>
            </a>
          </motion.div>

          {/* Footer signature */}
          <motion.div
            className="mt-24 flex items-center gap-6"
            initial={{ opacity: 0 }}
            animate={stage >= 4 ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="w-8 h-px bg-[#111]" aria-hidden="true" />
            <p className="font-mono text-[10px] tracking-[2px] uppercase"
               style={{ color: 'rgba(255,255,255,0.07)' }}>
              © 2025{' '}
              <span style={{ color: 'rgba(255,90,0,0.3)' }}>1X1</span>
              {' '}· Human Identity × Artificial Intelligence
            </p>
            <div className="w-8 h-px bg-[#111]" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
