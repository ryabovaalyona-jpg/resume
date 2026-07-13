import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Tag({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-ink/10 bg-white/50 px-3 py-1 text-[13px] font-medium text-ink-soft backdrop-blur-sm',
        className,
      )}
    >
      {children}
    </span>
  )
}
