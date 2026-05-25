'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useInView }    from '@/lib/hooks/useInView'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button }       from '@/components/ui/Button'
import { AUDIENCES }    from '@/lib/constants/content'
import { springReveal, springEyebrow, fadeIn, staggerContainer, fadeUp } from '@/animations/variants'
import { cn } from '@/lib/utils/cn'
import type { AudienceItem } from '@/types'

// ── Accessibility fix per audit: keyboard nav + aria-selected ─────────────

function AudienceTab({
  audience,
  isActive,
  index,
  total,
  onClick,
  onKeyDown,
}: {
  audience:   AudienceItem
  isActive:   boolean
  index:      number
  total:      number
  onClick:    () => void
  onKeyDown:  (e: React.KeyboardEvent) => void
}) {
  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`audience-panel-${audience.id}`}
      id={`audience-tab-${audience.id}`}
      tabIndex={isActive ? 0 : -1}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={cn(
        'group relative w-full text-left',
        'py-6 pl-6 pr-8',
        'border-b border-[#1A1A1A]',
        'transition-colors duration-200',
        isActive ? 'bg-[rgba(255,90,0,0.04)]' : 'hover:bg-[#0A0A0A]',
        'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FF5A00]',
      )}
    >
      {/* Left accent bar */}
      <div
        className={cn(
          'absolute left-0 top-0 w-[2px] bg-[#FF5A00]',
          'transition-all duration-300',
          isActive ? 'h-full' : 'h-0 group-hover:h-full',
        )}
        aria-hidden="true"
      />

      <div className="flex items-center justify-between">
        <div>
          <p className={cn(
            'font-mono text-[10px] tracking-[3px] uppercase mb-2 transition-colors duration-200',
            isActive ? 'text-[#FF5A00]' : 'text-[#2A2A2A] group-hover:text-[#FF5A00]',
          )}>
            {audience.label}
          </p>
          <h3 className={cn(
            'font-display text-[22px] tracking-[1px] leading-[1.1] transition-colors duration-200',
            isActive ? 'text-white' : 'text-[#444] group-hover:text-[#AAA]',
          )}>
            {audience.headline}
          </h3>
        </div>
        <span className={cn(
          'font-mono text-[14px] flex-shrink-0 ml-4 transition-all duration-200',
          isActive
            ? 'text-[#FF5A00]'
            : 'text-[#222] group-hover:text-[#555]',
        )} aria-hidden="true">
          →
        </span>
      </div>
    </button>
  )
}

function AudienceDetail({ audience }: { audience: AudienceItem }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={audience.id}
        role="tabpanel"
        id={`audience-panel-${audience.id}`}
        aria-labelledby={`audience-tab-${audience.id}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
        className="h-full flex flex-col justify-center"
      >
        <div className="mb-8">
          <span className="font-mono text-[10px] tracking-[4px] text-[#FF5A00] uppercase border border-[rgba(255,90,0,0.25)] px-3 py-1.5">
            {audience.signal}
          </span>
        </div>

        <h3 className="font-display text-white leading-[0.95] tracking-[2px] mb-8"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
          {audience.headline}
        </h3>

        <p className="font-sans text-[15px] font-light leading-[1.9] text-[#555] mb-10 max-w-[400px]">
          {audience.description}
        </p>

        <Button
          variant="ghost"
          label="Start a conversation →"
          href="/contact"
        />
      </motion.div>
    </AnimatePresence>
  )
}

// ── Section ────────────────────────────────────────────────────────────────

export function AudienceSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReduced                = useReducedMotion()
  const { ref, inView }               = useInView<HTMLDivElement>({ threshold: 0.15 })

  const activeAudience = AUDIENCES[activeIndex]

  // Keyboard navigation — Arrow keys cycle tabs
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, currentIndex: number) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        setActiveIndex((currentIndex + 1) % AUDIENCES.length)
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveIndex((currentIndex - 1 + AUDIENCES.length) % AUDIENCES.length)
      } else if (e.key === 'Home') {
        e.preventDefault()
        setActiveIndex(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        setActiveIndex(AUDIENCES.length - 1)
      }
    },
    []
  )

  return (
    <section
      ref={ref}
      className="bg-black border-b border-[#1A1A1A]"
      aria-labelledby="audience-heading"
    >
      <div className="max-w-[1320px] mx-auto px-[60px] py-28">

        {/* Header */}
        <motion.div
          className="mb-16"
          variants={staggerContainer}
          initial="hidden"
          animate={inView || prefersReduced ? 'visible' : 'hidden'}
        >
          <motion.div variants={springEyebrow} className="mb-8">
            <SectionLabel number="05" text="Who We Exist For" />
          </motion.div>
          <motion.h2
            id="audience-heading"
            variants={springReveal}
            className="font-display text-white leading-[0.95] tracking-[2px] max-w-[560px]"
            style={{ fontSize: 'clamp(40px, 5.5vw, 68px)' }}
          >
            THE SYSTEM IS<br />
            BUILT FOR{' '}
            <span className="text-[#FF5A00]">THOSE WHO</span>
          </motion.h2>
        </motion.div>

        {/* Qualification list */}
        <motion.div
          className="border border-[#1A1A1A] mb-20 p-8 max-w-[680px]"
          variants={fadeIn}
          initial="hidden"
          animate={inView || prefersReduced ? 'visible' : 'hidden'}
          transition={{ delay: 0.3 }}
        >
          {[
            'Believe speed and quality are not opposites.',
            'Have outgrown what traditional agencies deliver.',
            'Understand that AI is infrastructure, not a gimmick.',
            'Are building something that deserves to move faster.',
            'Want a partner who thinks before they produce.',
          ].map((statement, i) => (
            <div
              key={i}
              className="flex items-start gap-4 py-4 border-b border-[#111] last:border-b-0"
            >
              <span className="font-mono text-[10px] text-[#FF5A00] tracking-[2px] flex-shrink-0 pt-0.5">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="font-sans text-[14px] font-light leading-[1.7] text-[#555]">
                {statement}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Tab interface — WCAG 2.1 compliant */}
        <motion.div
          className="grid grid-cols-2 gap-0 border border-[#1A1A1A]"
          variants={fadeUp}
          initial="hidden"
          animate={inView || prefersReduced ? 'visible' : 'hidden'}
          transition={{ delay: 0.4 }}
        >
          {/* Tab list */}
          <div
            role="tablist"
            aria-label="Audience types"
            className="border-r border-[#1A1A1A]"
          >
            {AUDIENCES.map((audience, index) => (
              <AudienceTab
                key={audience.id}
                audience={audience}
                isActive={activeIndex === index}
                index={index}
                total={AUDIENCES.length}
                onClick={() => setActiveIndex(index)}
                onKeyDown={e => handleKeyDown(e, index)}
              />
            ))}
          </div>

          {/* Detail panel */}
          <div className="p-12 bg-[#080808] min-h-[300px]">
            <AudienceDetail audience={activeAudience} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
