import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/reveal'

interface SectionShellProps {
  id: string
  index: string
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export function SectionShell({
  id,
  index,
  title,
  subtitle,
  children,
  className,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        'mx-auto w-full max-w-[1200px] scroll-mt-24 px-5 py-20 sm:px-8 md:py-28',
        className,
      )}
    >
      <Reveal>
        <div className="mb-10 flex items-baseline gap-4 md:mb-14">
          <span className="font-mono text-sm tabular-nums text-gold">
            {index}
          </span>
          <span className="h-px flex-1 bg-ink/10" aria-hidden />
        </div>
        <h2 className="max-w-4xl text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            {subtitle}
          </p>
        ) : null}
      </Reveal>
      <div className="mt-12 md:mt-16">{children}</div>
    </section>
  )
}
