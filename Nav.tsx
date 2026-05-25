'use client'

import { useEffect, useState } from 'react'
import Link   from 'next/link'
import { motion } from 'framer-motion'
import { NAV_LINKS } from '@/lib/constants/content'
import { cn } from '@/lib/utils/cn'

// Nav CTA fixed per audit: "Start a Project" → "Enter 1X1 →"

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden,   setHidden]   = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 48)
      // Hide on scroll down past 100px, show on any upward scroll
      if (y > 100) {
        setHidden(y > lastY.current)
      } else {
        setHidden(false)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      id="site-nav"
      className="fixed top-0 left-0 right-0 z-50"
      animate={{
        y:               hidden ? '-100%' : '0%',
        backgroundColor: scrolled ? 'rgba(0,0,0,0.92)' : 'rgba(0,0,0,0)',
        borderBottomColor: scrolled ? 'rgba(26,26,26,1)' : 'rgba(26,26,26,0)',
        backdropFilter:  scrolled ? 'blur(12px)' : 'blur(0px)',
      }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      style={{ borderBottom: '1px solid transparent' }}
    >
      <nav
        className="max-w-[1320px] mx-auto px-[60px] h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link
          href="/"
          className="font-display text-[22px] tracking-[4px] text-white transition-colors"
          aria-label="1X1 — Home"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          1<span className="text-[#FF5A00]">X</span>1
        </Link>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-10 list-none" role="list">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'font-mono text-[10px] tracking-[3px] uppercase',
                  'text-[#444] hover:text-white',
                  'transition-colors duration-200',
                  'border-b border-transparent hover:border-[#FF5A00]',
                  'pb-0.5',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA — audit fix: "Enter 1X1 →" not "Start a Project" */}
        <Link
          href="/enter"
          className={cn(
            'hidden md:inline-flex items-center',
            'font-mono text-[10px] tracking-[3px] uppercase',
            'text-[#FF5A00] border border-[rgba(255,90,0,0.35)]',
            'px-5 py-2.5',
            'hover:bg-[#FF5A00] hover:text-black',
            'transition-all duration-200',
          )}
        >
          Enter 1X1 →
        </Link>
      </nav>
    </motion.header>
  )
}

// useRef needs to be imported
import { useRef } from 'react'
