import { GlassCard } from '@/components/ui/glass-card'
import { Reveal } from '@/components/ui/reveal'
import { SectionShell } from '@/components/ui/section-shell'
import { Tag } from '@/components/ui/tag'
import { siteContent } from '@/data/content'

const { skills } = siteContent

export function Skills() {
  return (
    <SectionShell id="skills" index={skills.index} title={skills.title}>
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.groups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.08}>
            <GlassCard className="h-full p-7">
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-gold">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
