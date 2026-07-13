'use client'

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GhostButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  target?: string
  className?: string
  ariaLabel?: string
}

const baseClasses =
  'group relative inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/50 bg-white/40 px-6 text-[15px] font-medium text-ink backdrop-blur-md transition-all duration-300 hover:border-gold/60 hover:bg-white/70 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

export function GhostButton({
  children,
  href,
  onClick,
  target,
  className,
  ariaLabel,
}: GhostButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        target={target}
        onClick={onClick}
        aria-label={ariaLabel}
        className={cn(baseClasses, className)}
      >
        {children}
      </a>
    )
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(baseClasses, className)}
    >
      {children}
    </button>
  )
}
