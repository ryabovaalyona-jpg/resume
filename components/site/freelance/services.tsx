import { GlassCard } from '@/components/ui/glass-card'
import { Reveal } from '@/components/ui/reveal'
import { SectionShell } from '@/components/ui/section-shell'
import { freelanceContent } from '@/data/freelance'

const { services } = freelanceContent

export function Services() {
  return (
    <SectionShell
      id="services"
      index={services.index}
      title={services.title}
      subtitle={services.subtitle}
    >
      <div className="grid gap-6 md:grid-cols-3">
        {services.cards.map((card, i) => (
          <Reveal key={card.name} delay={i * 0.1}>
            <GlassCard className="flex h-full flex-col p-7">
              <span className="mb-1 font-mono text-xs text-gold">0{i + 1}</span>
              <h3 className="font-serif text-2xl font-medium text-ink">
                {card.name}
              </h3>
              <p className="mt-4 text-pretty leading-relaxed text-ink-soft">
                {card.text}
              </p>
              <ul className="mt-6 flex-1 space-y-2">
                {card.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-sm leading-relaxed text-ink-soft"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
