import { GraduationCap } from 'lucide-react'
import { GlassCard } from '@/components/ui/glass-card'
import { Reveal } from '@/components/ui/reveal'
import { SectionShell } from '@/components/ui/section-shell'
import { siteContent } from '@/data/content'

const { education } = siteContent

export function Education({ index = education.index }: { index?: string }) {
  return (
    <SectionShell id="education" index={index} title={education.title}>
      <div className="grid gap-6 sm:grid-cols-2">
        {education.cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.08}>
            <GlassCard className="flex h-full items-start gap-4 p-7">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-deep-teal/10 text-deep-teal">
                <GraduationCap className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-serif text-xl font-medium text-ink">
                  {card.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{card.text}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
