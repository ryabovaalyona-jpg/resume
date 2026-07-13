'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { GlassCard } from '@/components/ui/glass-card'
import { Reveal } from '@/components/ui/reveal'
import { SectionShell } from '@/components/ui/section-shell'
import { Tag } from '@/components/ui/tag'
import { siteContent } from '@/data/content'
import { links } from '@/data/links'

const { work } = siteContent

type WorkCase = (typeof work.cases)[number]

const externalLink: Record<string, string | undefined> = {
  waves: links.waves,
  animi: links.animi,
  agency: '#experience',
}

function CaseCard({ item, index }: { item: WorkCase; index: number }) {
  const [open, setOpen] = useState(false)
  const panelId = `case-panel-${item.id}`

  return (
    <GlassCard interactive={false} className="overflow-hidden">
      <div className="grid md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-full">
          <Image
            src={item.image || '/placeholder.svg'}
            alt={`Визуал проекта ${item.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/40 to-transparent md:bg-gradient-to-r" />
        </div>

        <div className="flex flex-col p-7 md:p-9">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold">
            {item.label}
          </span>
          <h3 className="mt-3 font-serif text-3xl font-medium text-ink md:text-4xl">
            {item.title}
          </h3>
          <p className="mt-4 text-pretty leading-relaxed text-ink-soft">
            {item.intro}
          </p>

          {'chips' in item && item.chips ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {item.chips.map((c) => (
                <Tag key={c}>{c}</Tag>
              ))}
            </div>
          ) : null}

          <AnimatePresence initial={false}>
            {open ? (
              <motion.div
                id={panelId}
                key="panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 space-y-6 border-t border-ink/10 pt-6">
                  {'metrics' in item && item.metrics ? (
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-2">
                        Ключевые результаты
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {item.metrics.map((m) => (
                          <li key={m}>
                            <Tag className="bg-white/70">{m}</Tag>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {'did' in item && item.did ? (
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-2">
                        Что я делала
                      </p>
                      <ul className="space-y-2">
                        {item.did.map((d) => (
                          <li
                            key={d}
                            className="flex gap-3 text-sm leading-relaxed text-ink-soft"
                          >
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {'snapshots' in item && item.snapshots ? (
                    <div className="space-y-4">
                      {item.snapshots.map((s) => (
                        <div key={s.title}>
                          <p className="font-medium text-ink">{s.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">
                            {s.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {'result' in item && item.result ? (
                    <p className="rounded-2xl bg-deep-teal/8 p-4 text-sm italic leading-relaxed text-ink-soft">
                      {item.result}
                    </p>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              className="inline-flex items-center gap-2 text-sm font-medium text-deep-teal transition-colors hover:text-midnight"
            >
              {open ? 'Свернуть' : item.cta}
              <ChevronDown
                className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`}
                aria-hidden
              />
            </button>

            {externalLink[item.id] && externalLink[item.id] !== '#experience' ? (
              <a
                href={externalLink[item.id]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-deep-teal hover:underline"
              >
                Открыть сайт
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

export function SelectedWork() {
  return (
    <SectionShell
      id="work"
      index={work.index}
      title={work.title}
      subtitle={work.subtitle}
    >
      <div className="flex flex-col gap-6">
        {work.cases.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.05}>
            <CaseCard item={item} index={i} />
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
