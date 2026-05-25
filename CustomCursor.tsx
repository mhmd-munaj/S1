'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

type CursorState = 'default' | 'button' | 'text' | 'image'

const RING_CONFIG: Record<CursorState, { size: number; borderColor: string; bg: string }> = {
  default: { size: 28, borderColor: 'rgba(255,255,255,0.2)', bg: 'transparent' },
  button:  { size: 52, borderColor: 'rgba(255,90,0,0.55)',   bg: 'rgba(255,90,0,0.05)' },
  text:    { size: 2,  borderColor: 'rgba(255,255,255,0.5)', bg: 'transparent' },
  image:   { size: 36, borderColor: 'rgba(255,255,255,0.25)', bg: 'transparent' },
}

export function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const [mounted,      setMounted]      = useState(false)
  const [cursorState,  setCursorState]  = useState<CursorState>('default')

  // Raw mouse position
  const mouseRef = useRef({ x: -100, y: -100 })
  // Smoothed ring position
  const ringRef  = useRef({ x: -100, y: -100 })
  // Dot position (tighter lag)
  const dotRef   = useRef({ x: -100, y: -100 })

  // DOM element refs
  const outerEl = useRef<HTMLDivElement>(null)
  const dotEl   = useRef<HTMLDivElement>(null)
  const rafId   = useRef<number>()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || prefersReduced) return

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    // Detect element type under cursor for state changes
    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (!el) return

      if (
        el.closest('button, a, [role="button"], [data-cursor="button"]') ||
        el.tagName === 'BUTTON' || el.tagName === 'A'
      ) {
        setCursorState('button')
      } else if (el.closest('input, textarea, [contenteditable]')) {
        setCursorState('text')
      } else if (el.closest('img, [data-cursor="image"]')) {
        setCursorState('image')
      } else {
        setCursorState('default')
      }
    }

    window.addEventListener('mousemove',  onMove,  { passive: true })
    window.addEventListener('mouseover',  onOver,  { passive: true })

    // RAF loop — dual lerp rates
    const animate = () => {
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      // Dot — 28% lerp (responsive)
      dotRef.current.x += (mx - dotRef.current.x) * 0.28
      dotRef.current.y += (my - dotRef.current.y) * 0.28

      // Ring — 9% lerp (luxuriously lagged)
      ringRef.current.x += (mx - ringRef.current.x) * 0.09
      ringRef.current.y += (my - ringRef.current.y) * 0.09

      if (dotEl.current) {
        dotEl.current.style.left = `${dotRef.current.x}px`
        dotEl.current.style.top  = `${dotRef.current.y}px`
      }

      if (outerEl.current) {
        outerEl.current.style.left = `${ringRef.current.x}px`
        outerEl.current.style.top  = `${ringRef.current.y}px`
      }

      rafId.current = requestAnimationFrame(animate)
    }
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [mounted, prefersReduced])

  if (!mounted || prefersReduced) return null

  const config = RING_CONFIG[cursorState]
  const isText = cursorState === 'text'

  return (
    <>
      {/* Outer ring — lags behind */}
      <div
        ref={outerEl}
        className="fixed pointer-events-none z-[9999]"
        style={{
          width:        config.size,
          height:       isText ? 22 : config.size,
          borderRadius: isText ? 2  : '50%',
          border:       `1px solid ${config.borderColor}`,
          background:   config.bg,
          transform:    'translate(-50%, -50%)',
          transition:   'width 0.3s cubic-bezier(0.4,0,0.2,1), height 0.3s cubic-bezier(0.4,0,0.2,1), border-color 0.25s ease, background 0.25s ease, border-radius 0.2s ease',
          mixBlendMode: 'difference',
        }}
        aria-hidden="true"
      />

      {/* Dot — tight follow */}
      <div
        ref={dotEl}
        className="fixed pointer-events-none z-[10000]"
        style={{
          width:        cursorState === 'button' ? 5 : 3,
          height:       cursorState === 'button' ? 5 : 3,
          borderRadius: '50%',
          background:   cursorState === 'text' ? 'transparent' : '#FF5A00',
          transform:    'translate(-50%, -50%)',
          transition:   'width 0.2s ease, height 0.2s ease',
          boxShadow:    '0 0 6px rgba(255,90,0,0.7)',
        }}
        aria-hidden="true"
      />
    </>
  )
}
