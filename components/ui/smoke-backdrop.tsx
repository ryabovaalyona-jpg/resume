'use client'

import { GemSmoke } from '@paper-design/shaders-react'
import { cn } from '@/lib/utils'

interface SmokeBackdropProps {
  className?: string
  /** 'teal' | 'gold' | 'mixed' */
  variant?: 'teal' | 'gold' | 'mixed'
  opacity?: number
  speed?: number
  shape?: 'circle' | 'daisy' | 'diamond' | 'metaballs'
}

const palettes: Record<string, string[]> = {
  teal: ['#0d2430', '#163d3a', '#7c98a3'],
  gold: ['#163d3a', '#c6a05a', '#e7d2a3'],
  mixed: ['#0d2430', '#163d3a', '#c6a05a', '#e7d2a3'],
}

export function SmokeBackdrop({
  className,
  variant = 'mixed',
  opacity = 0.5,
  speed = 0.5,
  shape = 'circle',
}: SmokeBackdropProps) {
  return (
    <div
      className={cn('pointer-events-none absolute inset-0 -z-10', className)}
      style={{ opacity }}
      aria-hidden
    >
      <GemSmoke
        colorBack="#f4f0e800"
        colorInner="#f4f0e800"
        colors={palettes[variant]}
        shape={shape}
        outerGlow={0.55}
        innerGlow={0.9}
        innerDistortion={0.85}
        outerDistortion={0.6}
        offset={0}
        angle={30}
        size={0.85}
        scale={0.7}
        speed={speed}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
}
