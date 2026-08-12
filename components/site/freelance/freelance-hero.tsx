'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Image from 'next/image'
import { GhostButton } from '@/components/ui/ghost-button'
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button'
import { SmokeBackdrop } from '@/components/ui/smoke-backdrop'
import { freelanceContent } from '@/data/freelance'
import { links } from '@/data/links'

const { hero } = freelanceContent

const chipPositions = [
  'left-2 top-6 sm:-left-6',
  'right-2 top-1/2 sm:-right-8',
  'left-4 bottom-6',
]

export function FreelanceHero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 md:pb-24 md:pt-40"
    >
      <SmokeBackdrop
        variant="mixed"
        opacity={0.42}
        speed={0.45}
        className="[mask-image:radial-gradient(circle_at_60%_35%,black,transparent_75%)]"
      />

      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center rounded-full border border-ink/10 bg-white/50 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.28em] text-deep-teal backdrop-blur-sm"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="max-w-3xl text-balance font-serif text-5xl font-medium leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted"
          >
            {hero.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-5 max-w-xl text-pretty text-lg font-medium leading-relaxed text-deep-teal"
          >
            {hero.ctaLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <LiquidMetalButton
              label={hero.primaryCta}
              href={links.telegram}
              target="_blank"
            />
            <GhostButton href="#services">
              {hero.secondaryCta}
              <ArrowDown
                className="size-4 transition-transform group-hover:translate-y-0.5"
                aria-hidden
              />
            </GhostButton>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="glass-card relative aspect-[4/5] w-full"
          >
            <Image
              src="/images/portrait.jpg"
              alt="Портрет Алены Морозовой"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="rounded-[28px] object-cover"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/40" />
          </motion.div>

          {hero.labels.map((label, i) => (
            <motion.div
              key={label}
              className={`absolute ${chipPositions[i]} max-w-[52%]`}
              initial={{ opacity: 0, y: 10 }}
              animate={
                reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -8, 0] }
              }
              transition={
                reduce
                  ? { duration: 0.5, delay: 0.4 + i * 0.1 }
                  : {
                      opacity: { duration: 0.5, delay: 0.4 + i * 0.12 },
                      y: {
                        duration: 5 + i,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.4,
                      },
                    }
              }
            >
              <span className="glass-panel block rounded-2xl px-4 py-2.5 text-[13px] font-medium leading-snug text-ink-soft shadow-[0_10px_30px_rgba(13,36,48,0.12)]">
                {label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
