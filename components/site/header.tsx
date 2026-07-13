'use client'

import { Menu, Send, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { siteContent } from '@/data/content'
import { links } from '@/data/links'
import { cn } from '@/lib/utils'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-2' : 'py-4',
      )}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div
          className={cn(
            'flex items-center justify-between rounded-full border border-white/50 px-4 py-2.5 transition-all duration-500 sm:px-6',
            scrolled
              ? 'bg-white/65 shadow-[0_10px_40px_rgba(13,36,48,0.12)] backdrop-blur-xl'
              : 'bg-white/30 backdrop-blur-md',
          )}
        >
          <a
            href="#top"
            className="font-serif text-lg font-semibold tracking-[0.18em] text-ink"
          >
            {siteContent.brand.name}
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
            {siteContent.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-deep-teal"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="hidden items-center rounded-full border border-ink/10 bg-white/40 text-xs font-medium sm:flex"
              aria-label="Переключение языка, доступен только русский"
            >
              <span className="rounded-full bg-deep-teal px-2.5 py-1 text-primary-foreground">
                RU
              </span>
              <span className="px-2.5 py-1 text-muted-2">EN</span>
            </div>

            <a
              href={links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-deep-teal px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-midnight sm:inline-flex"
            >
              <Send className="size-4" aria-hidden />
              Telegram
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={open}
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/10 bg-white/40 text-ink lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav
            className="mt-2 flex flex-col gap-1 rounded-3xl border border-white/50 bg-white/80 p-3 shadow-[0_16px_50px_rgba(13,36,48,0.15)] backdrop-blur-xl lg:hidden"
            aria-label="Мобильная навигация"
          >
            {siteContent.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-ink-soft transition-colors hover:bg-white/70 hover:text-deep-teal"
              >
                {item.label}
              </a>
            ))}
            <a
              href={links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-deep-teal px-4 py-3 text-base font-medium text-primary-foreground"
            >
              <Send className="size-4" aria-hidden />
              Написать в Telegram
            </a>
          </nav>
        ) : null}
      </div>
    </header>
  )
}
