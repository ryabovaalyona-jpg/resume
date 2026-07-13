import { Briefcase, Mail } from 'lucide-react'
import { GhostButton } from '@/components/ui/ghost-button'
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button'
import { Reveal } from '@/components/ui/reveal'
import { SmokeBackdrop } from '@/components/ui/smoke-backdrop'
import { siteContent } from '@/data/content'
import { links } from '@/data/links'

const { contact } = siteContent

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0z" />
    </svg>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 md:py-32"
    >
      <SmokeBackdrop
        variant="gold"
        opacity={0.4}
        speed={0.4}
        shape="daisy"
        className="[mask-image:radial-gradient(circle_at_50%_50%,black,transparent_72%)]"
      />
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="font-mono text-sm text-gold">{contact.index}</span>
          <h2 className="mt-5 text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
            {contact.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
            {contact.text}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <LiquidMetalButton
              label="Написать в Telegram"
              href={links.telegram}
              target="_blank"
            />
            <GhostButton href={links.email} ariaLabel="Написать на почту">
              <Mail className="size-4" aria-hidden />
              Email
            </GhostButton>
            <GhostButton
              href={links.hh}
              target="_blank"
              ariaLabel="Профиль на HeadHunter"
            >
              <Briefcase className="size-4" aria-hidden />
              HeadHunter
            </GhostButton>
            <GhostButton
              href={links.linkedin}
              target="_blank"
              ariaLabel="LinkedIn профиль"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </GhostButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
