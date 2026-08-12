import { GlassCard } from '@/components/ui/glass-card'
import { Reveal } from '@/components/ui/reveal'
import { SectionShell } from '@/components/ui/section-shell'
import { siteContent } from '@/data/content'

const { about } = siteContent

export function About({ index = about.index }: { index?: string }) {
  return (
    <SectionShell id="about" index={index} title={about.title}>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-pretty text-lg leading-relaxed text-ink-soft"
            >
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="grid gap-4 sm:grid-cols-2">
          {about.stats.map((stat) => (
            <GlassCard
              key={stat.value}
              className="flex flex-col justify-between gap-3 p-6"
            >
              <span className="font-serif text-4xl font-semibold text-deep-teal">
                {stat.value}
              </span>
              <span className="text-sm leading-relaxed text-muted">
                {stat.label}
              </span>
            </GlassCard>
          ))}
        </Reveal>
      </div>
    </SectionShell>
  )
}
