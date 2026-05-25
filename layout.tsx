import type { Metadata } from 'next'
import localFont     from 'next/font/local'
import { Nav }          from '@/components/layout/Nav'
import { CustomCursor } from '@/components/layout/CustomCursor'
import '@/app/globals.css'

const bebasNeue = localFont({
  src:      '../../public/fonts/BebasNeue-Regular.woff2',
  variable: '--font-display',
  display:  'block',
  preload:  true,
})

const spaceGrotesk = localFont({
  src:      '../../public/fonts/SpaceGrotesk-Variable.woff2',
  variable: '--font-sans',
  display:  'swap',
  preload:  true,
})

const dmMono = localFont({
  src:      '../../public/fonts/DMMono-Regular.woff2',
  variable: '--font-mono',
  display:  'swap',
  preload:  false,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://1x1.co'),
  title:        { template: '%s — 1X1', default: '1X1' },
  description:  'Human Identity × Artificial Intelligence',
  robots:       { index: true, follow: true },
  alternates:   { canonical: 'https://1x1.co' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={[
        'dark',
        bebasNeue.variable,
        spaceGrotesk.variable,
        dmMono.variable,
      ].join(' ')}
    >
      <body className="bg-black text-white antialiased cursor-none">
        {/* Skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#FF5A00] focus:text-black focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-widest focus:uppercase"
        >
          Skip to main content
        </a>

        {/* Custom cursor — must be first so it renders above everything */}
        <CustomCursor />

        <Nav />

        {children}
      </body>
    </html>
  )
}
