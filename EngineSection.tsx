'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useInView }    from '@/lib/hooks/useInView'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { XMark }        from '@/components/ui/XMark'
import { ENGINE_PRINCIPLES } from '@/lib/constants/content'
import {
  springReveal,
  springEyebrow,
  fadeIn,
  fadeUp,
  staggerContainer,
} from '@/animations/variants'
import { cn } from '@/lib/utils/cn'

// ── Parallel Track Diagram ─────────────────────────────────────────────────
// Replaces the generic spinning ring.
// Two independent vertical tracks (Human / AI) pulse downward at different
// rates and converge at a central X mark — visually expressing the concept.

function ParallelTrackDiagram() {
  const prefersReduced = useReducedMotion()

  return (
    <div
      className="relative w-[260px] h-[240px] flex-shrink-0"
      role="img"
      aria-label="Diagram showing human thinking and AI processing in parallel, converging at the 1X1 system"
    >
      {/* Left track label */}
      <div className="absolute top-0 left-[52px] -translate-x-1/2">
        <span className="font-mono text-[9px] tracking-[3px] text-[#555] uppercase">Human</span>
      </div>

      {/* Right track label */}
      <div className="absolute top-0 right-[40px] translate-x-1/2">
        <span className="font-mono text-[9px] tracking-[3px] text-[#FF5A00] uppercase">AI</span>
      </div>

      {/* Left track line (Human — white, slower) */}
      <div
        className="absolute left-[52px] -translate-x-1/2"
        style={{ top: 24, bottom: 80, width: 1, background: '#1A1A1A' }}
        aria-hidden="true"
      >
        {!prefersReduced && (
          <div
            className="absolute left-0 w-[1px] bg-white"
            style={{
              height: '30%',
              animation: 'track-pulse-slow 2.8s ease-in-out infinite',
              boxShadow: '0 0 4px rgba(255,255,255,0.3)',
            }}
          />
        )}
      </div>

      {/* Right track line (AI — orange, faster) */}
      <div
        className="absolute right-[40px] translate-x-1/2"
        style={{ top: 24, bottom: 80, width: 1, background: '#1A1A1A' }}
        aria-hidden="true"
      >
        {!prefersReduced && (
          <div
            className="absolute left-0 w-[1px] bg-[#FF5A00]"
            style={{
              height: '30%',
              animation: 'track-pulse-fast 1.6s ease-in-out infinite',
              boxShadow: '0 0 6px rgba(255,90,0,0.5)',
            }}
          />
        )}
      </div>

      {/* Convergence lines from both tracks to center X */}
      <svg
        className="absolute"
        style={{ bottom: 44, left: 0, right: 0, width: '100%', height: 52 }}
        viewBox="0 0 260 52"
        fill="none"
        aria-hidden="true"
      >
        {/* Left to center */}
        <path
          d="M52 0 Q52 40 130 44"
          stroke="#2A2A2A"
          strokeWidth="1"
          fill="none"
        />
        {/* Right to center */}
        <path
          d="M220 0 Q220 40 130 44"
          stroke="#2A2A2A"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* Center X mark — convergence point */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
        <XMark size={40} animate={false} interactive={false} />
      </div>

      {/* Convergence label */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="font-mono text-[9px] tracking-[2px] text-[#2A2A2A] uppercase">
          1X1 System
        </span>
      </div>

      <style>{`
        @keyframes track-pulse-slow {
          0%   { top: -30%; opacity: 0; }
          20%  { opacity: 1; }
          80%  { opacity: 1; }
          100% { top: 130%; opacity: 0; }
        }
        @keyframes track-pulse-fast {
          0%   { top: -30%; opacity: 0; }
          15%  { opacity: 1; }
          75%  { opacity: 1; }
          100% { top: 130%; opacity: 0; }
        }
      `}</style>
    </div>
  )
}

// ── Principle Row ──────────────────────────────────────────────────────────

function PrincipleRow({
  principle,
}: {
  principle: { order: string; title: string; body: string }
}) {
  return (
    <motion.div
      className={cn(
        'group relative flex items-start gap-8',
        'py-10 border-b border-[#1A1A1A] cursor-default',
      )}
      variants={fadeUp}
      whileHover={{ x: 4, transition: { duration: 0.2 } }}
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-0 w-[2px] bg-[#FF5A00] h-0 group-hover:h-full transition-all duration-300"
        aria-hidden="true"
      />

      <div className="w-12 flex-shrink-0 pt-1">
        <span className="font-mono text-[11px] tracking-[3px] text-[#FF5A00]">
          {principle.order}
        </span>
      </div>

      <div className="w-72 flex-shrink-0 pt-1">
        <h3 className="font-display text-[26px] tracking-[2px] leading-[1] text-[#777] group-hover:text-white transition-colors duration-300">
          {principle.title}
        </h3>
      </div>

      <div className="flex-1 pt-1 max-w-[480px]">
        <p className="font-sans text-[13px] font-light leading-[1.9] text-[#444] group-hover:text-[#666] transition-colors duration-300">
          {principle.body}
        </p>
      </div>

      <div className="flex-shrink-0 self-center opacity-0 group-hover:opacity-100 transition-opacity duration-200" aria-hidden="true">
        <span className="font-mono text-[13px] text-[#FF5A00]">→</span>
      </div>
    </motion.div>
  )
}

// ── Section ────────────────────────────────────────────────────────────────

export function EngineSection() {
  const prefersReduced = useReducedMotion()
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12 })

  return (
    <section
      ref={ref}
      className="relative bg-[#080808] border-b border-[#1A1A1A]"
      aria-labelledby="engine-heading"
    >
      {/* Intro */}
      <div className="max-w-[1320px] mx-auto px-[60px] pt-28 pb-20">
        <motion.div
          className="flex items-start justify-between gap-20"
          variants={staggerContainer}
          initial="hidden"
          animate={inView || prefersReduced ? 'visible' : 'hidden'}
        >
          <div className="flex-1 max-w-[520px]">
            <motion.div variants={springEyebrow} className="mb-10">
              <SectionLabel number="03" text="The 1X1 Engine" />
            </motion.div>

            <motion.h2
              id="engine-heading"
              variants={springReveal}
              className="font-display text-white leading-[0.95] tracking-[2px] mb-8"
              style={{ fontSize: 'clamp(44px, 6vw, 80px)' }}
            >
              HOW HUMAN<br />
              <span className="text-[#FF5A00]">MEETS</span> MACHINE
            </motion.h2>

            <motion.p
              variants={fadeIn}
              className="font-sans text-[15px] font-light leading-[1.9] text-[#555] max-w-[400px]"
            >
              Traditional creative processes run sequentially — humans wait,
              agencies wait, approvals wait. We run human intelligence and
              AI capability in parallel, at all times.
            </motion.p>
          </div>

          {/* Parallel track diagram — replaces spinner */}
          <motion.div
            variants={fadeIn}
            className="flex-shrink-0 hidden lg:flex items-center justify-center pt-8"
          >
            <ParallelTrackDiagram />
          </motion.div>
        </motion.div>
      </div>

      {/* Principles */}
      <div className="max-w-[1320px] mx-auto px-[60px] pb-28">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView || prefersReduced ? 'visible' : 'hidden'}
        >
          <div className="border-t border-[#1A1A1A]">
            {ENGINE_PRINCIPLES.map(p => (
              <PrincipleRow key={p.order} principle={p} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stat strip — CSS animation, no Framer */}
      <div className="border-t border-[#1A1A1A]">
        <div className="max-w-[1320px] mx-auto px-[60px]">
          <div className="grid grid-cols-3 divide-x divide-[#1A1A1A]">
            {[
              { stat: '10×',  label: 'Faster to market',     sub: 'vs traditional agency' },
              { stat: '∞',    label: 'Creative combinations', sub: 'AI-generated option space' },
              { stat: '24/7', label: 'Intelligence active',   sub: 'No downtime. No bandwidth cap.' },
            ].map(({ stat, label, sub }) => (
              <div key={stat} className="py-10 px-8 first:pl-0 last:pr-0">
                <div
                  className="font-display text-[#FF5A00] leading-[1] mb-2"
                  style={{ fontSize: 'clamp(40px, 5vw, 60px)', letterSpacing: '-1px' }}
                  aria-label={`${stat} — ${label}`}
                >
                  {stat}
                </div>
                <div className="font-sans text-[14px] font-light text-[#AAA] mb-1">{label}</div>
                <div className="font-mono text-[10px] tracking-[2px] text-[#2A2A2A] uppercase">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
