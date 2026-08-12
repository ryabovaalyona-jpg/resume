import { Reveal } from '@/components/ui/reveal'
import { SectionShell } from '@/components/ui/section-shell'
import { siteContent } from '@/data/content'

const { experience } = siteContent

export function ExperienceTimeline({
  index = experience.index,
}: {
  index?: string
}) {
  return (
    <SectionShell id="experience" index={index} title={experience.title}>
      <div className="relative">
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/60 via-ink/15 to-transparent md:left-[calc(180px+7px)]"
          aria-hidden
        />
        <ul className="flex flex-col gap-10">
          {experience.items.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.06}>
              <li className="relative grid gap-3 pl-8 md:grid-cols-[180px_1fr] md:gap-8 md:pl-0">
                <span
                  className="absolute left-0 top-1.5 size-4 rounded-full border-2 border-background bg-deep-teal shadow-[0_0_0_4px_rgba(198,160,90,0.25)] md:left-[180px]"
                  aria-hidden
                />
                <span className="font-mono text-sm text-deep-teal md:text-right md:pr-8">
                  {item.period}
                </span>
                <div className="md:pl-8">
                  <h3 className="font-serif text-xl font-medium text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-pretty leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </SectionShell>
  )
}
