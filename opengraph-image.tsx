import { ImageResponse } from 'next/og'

export const runtime     = 'edge'
export const alt         = '1X1 — Human Identity × Artificial Intelligence'
export const size        = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background:     '#000',
          width:          '100%',
          height:         '100%',
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          gap:            32,
          position:       'relative',
        }}
      >
        {/* Subtle orange bloom */}
        <div
          style={{
            position:     'absolute',
            width:        600,
            height:       600,
            borderRadius: '50%',
            background:   'radial-gradient(circle, rgba(255,90,0,0.15) 0%, transparent 70%)',
            top:          '50%',
            left:         '50%',
            transform:    'translate(-50%, -50%)',
          }}
        />

        {/* X mark — drawn as two crossing rectangles */}
        <div style={{ position: 'relative', width: 80, height: 80, display: 'flex' }}>
          <div
            style={{
              position:        'absolute',
              width:           96,
              height:          12,
              background:      '#FF5A00',
              top:             '50%',
              left:            '50%',
              transform:       'translate(-50%, -50%) rotate(45deg)',
              borderRadius:    1,
            }}
          />
          <div
            style={{
              position:     'absolute',
              width:        96,
              height:       12,
              background:   '#FF5A00',
              top:          '50%',
              left:         '50%',
              transform:    'translate(-50%, -50%) rotate(-45deg)',
              borderRadius: 1,
            }}
          />
        </div>

        {/* Brand name */}
        <div
          style={{
            fontSize:      64,
            fontWeight:    400,
            color:         '#FFFFFF',
            letterSpacing: 12,
            lineHeight:    1,
          }}
        >
          1<span style={{ color: '#FF5A00' }}>X</span>1
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize:      18,
            color:         '#666666',
            letterSpacing: 5,
            textTransform: 'uppercase',
          }}
        >
          Human Identity × Artificial Intelligence
        </div>
      </div>
    ),
    { ...size }
  )
}
