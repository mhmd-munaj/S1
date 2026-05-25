'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useInView }     from '@/lib/hooks/useInView'
import { SectionLabel }  from '@/components/ui/SectionLabel'
import { Ticker }        from '@/components/ui/Ticker'
import { OBJECTS, TICKER_ITEMS } from '@/lib/constants/content'
import {
  springReveal,
  springEyebrow,
  fadeIn,
  staggerContainer,
} from '@/animations/variants'
import { cn } from '@/lib/utils/cn'
import type { ObjectItem } from '@/types'

// ── ObjectPanel ────────────────────────────────────────────────────────────
// Each panel is full-viewport. The image has its own scroll-driven parallax
// (y: 20px → -20px) independent of copy, creating spatial depth.

function ObjectPanel({ object, index }: { object: ObjectItem; index: number }) {
  const prefersReduced         = useReducedMotion()
  const panelRef               = useRef<HTMLDivElement>(null)
  const { ref: inViewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.25 })
  const isLeft                 = object.imageAlign === 'left'

  // ── Image parallax ───────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ['start end', 'end start'],
  })

  // Image drifts 40px total over the panel's scroll range
  const imageY = useTransform(scrollYProgress, [0, 1], [20, -20])

  // Combined ref callback
  const setRefs = (el: HTMLDivElement | null) => {
    panelRef.current = el
    ;(inViewRef as React.MutableRefObject<HTMLDivElement | null>).current = el
  }

  return (
    <div
      ref={setRefs}
      className={cn(
        'relative flex min-h-screen items-center',
        'border-b border-[#1A1A1A] overflow-hidden',
      )}
      aria-label={`${object.metaphor} — ${object.headline}`}
    >
      {/* Ghost number */}
      <div
        className="absolute pointer-events-none select-none"
        style={{
          fontFamily:    "'Bebas Neue', sans-serif",
          fontSize:      'clamp(160px, 24vw, 320px)',
          color:         'rgba(255,255,255,0.016)',
          lineHeight:    1,
          letterSpacing: '-4px',
          right:         isLeft ? 'auto' : '-0.05em',
          left:          isLeft ? '-0.05em' : 'auto',
          bottom:        '-0.12em',
        }}
        aria-hidden="true"
      >
        {String(object.order).padStart(2, '0')}
      </div>

      <div className={cn('relative z-10 w-full flex', isLeft ? 'flex-row-reverse' : 'flex-row')}>

        {/* ── Copy column ── */}
        <motion.div
          className={cn(
            'w-[42%] flex-shrink-0 flex flex-col justify-center',
            'px-[60px] py-24',
          )}
          variants={staggerContainer}
          initial="hidden"
          animate={inView || prefersReduced ? 'visible' : 'hidden'}
        >
          <motion.div variants={springEyebrow} className="mb-8">
            <SectionLabel
              number={`0${object.order}`}
              text={object.id.replace('-', ' ')}
            />
          </motion.div>

          {/* Metaphor tag */}
          <motion.p
            variants={springEyebrow}
            className="font-mono text-[11px] tracking-[5px] text-[#FF5A00] uppercase mb-4"
          >
            {object.metaphor}
          </motion.p>

          {/* Headline — spring */}
          <motion.h2
            variants={springReveal}
            className="font-display text-white leading-[0.95] tracking-[2px] mb-4"
            style={{ fontSize: 'clamp(40px, 5.5vw, 72px)' }}
          >
            {object.headline}
          </motion.h2>

          {/* Subhead */}
          <motion.p
            variants={fadeIn}
            className="font-mono text-[10px] tracking-[3px] text-[#3A3A3A] uppercase mb-8"
          >
            {object.subhead}
          </motion.p>

          {/* Orange divider */}
          <motion.div
            variants={{
              hidden:  { scaleX: 0 },
              visible: {
                scaleX: 1,
                transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.2 },
              },
            }}
            className="w-12 h-px bg-[#FF5A00] mb-8 origin-left"
            aria-hidden="true"
          />

          {/* Copy */}
          <motion.p
            variants={fadeIn}
            className="font-sans text-[14px] font-light leading-[1.9] text-[#666] max-w-[340px]"
          >
            {object.copy}
          </motion.p>

          {/* Counter */}
          <motion.p
            variants={fadeIn}
            className="font-mono text-[10px] tracking-[2px] text-[#222] mt-12"
            aria-label={`Object ${object.order} of 5`}
          >
            {String(object.order).padStart(2, '0')} / 05
          </motion.p>
        </motion.div>

        {/* ── Image column — parallax ── */}
        <motion.div
          className={cn(
            'flex-1 relative self-stretch min-h-[520px] overflow-hidden',
            'border-[#1A1A1A]',
            isLeft ? 'border-r' : 'border-l',
          )}
          variants={{
            hidden:  { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.8 } },
          }}
          initial="hidden"
          animate={inView || prefersReduced ? 'visible' : 'hidden'}
          whileHover="hover"
        >
          {/* Image with independent parallax y */}
          <motion.div
            className="absolute inset-0"
            // Extends slightly beyond bounds so parallax doesn't reveal edge
            style={{
              top:    '-5%',
              bottom: '-5%',
              y:      prefersReduced ? 0 : imageY,
            }}
          >
            <motion.div
              className="w-full h-full"
              variants={{
                hidden:  { opacity: 0 },
                visible: { opacity: 0.78, transition: { duration: 1 } },
                hover:   { opacity: 0.96, transition: { duration: 0.4 } },
              }}
            >
              <Image
                src={object.imageSrc}
                alt={object.imageAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 58vw"
                priority={index === 0}
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUA..."
              />
            </motion.div>
          </motion.div>

          {/* Hover reveal label */}
          <motion.div
            className={cn(
              'absolute bottom-6 font-mono text-[10px] tracking-[2px]',
              'text-[#3A3A3A] uppercase z-10',
              isLeft ? 'left-6' : 'right-6',
            )}
            variants={{
              hidden:  { opacity: 0 },
              visible: { opacity: 0 },
              hover:   { opacity: 1, transition: { duration: 0.3 } },
            }}
            aria-hidden="true"
          >
            {object.metaphor} →
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

// ── Section ────────────────────────────────────────────────────────────────

export function ProductStorySection() {
  return (
    <section aria-label="Brand object storytelling — what 1X1 represents">
      <Ticker items={TICKER_ITEMS} speed={28} />
      {OBJECTS.map((object, index) => (
        <ObjectPanel key={object.id} object={object} index={index} />
      ))}
    </section>
  )
}
