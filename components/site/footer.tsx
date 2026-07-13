import { siteContent } from '@/data/content'

const { footer } = siteContent

export function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-serif text-lg font-semibold tracking-[0.14em] text-ink">
            {footer.name}
          </p>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-2">
            {footer.tagline}
          </p>
        </div>
        <p className="text-sm text-muted">{footer.year}</p>
      </div>
    </footer>
  )
}
