import { PixelArt } from '@/components/pixel-art'

export function Achievement() {
  return (
    <section aria-labelledby="achievement-title" className="relative mx-auto w-full max-w-3xl">
      <p className="absolute -top-8 right-4 rotate-3 font-hand text-2xl text-primary sm:-right-4">{'a proud moment!'}</p>
      <PixelArt shape="sparkle" pixel={4} className="absolute -left-4 -top-5 text-primary" />

      <div className="group overflow-hidden rounded-md border-2 border-ink bg-primary text-primary-foreground shadow-[8px_8px_0_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1">
        <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-3 py-1.5">
          <span className="font-mono text-xs tracking-wide">{'notification.exe'}</span>
          <span className="font-mono text-xs">{'[ x ]'}</span>
        </div>

        <div className="flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="flex size-24 shrink-0 items-center justify-center rounded-md border-2 border-ink bg-card text-primary shadow-hard transition-transform group-hover:-rotate-6">
            <PixelArt shape="trophy" pixel={6} />
          </span>
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-widest text-sky">{'>> achievement unlocked'}</p>
            <h2 id="achievement-title" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              {'Techstorm 2.0 — Top 5'}
            </h2>
            <p className="max-w-lg text-pretty leading-relaxed text-primary-foreground/90">
              Secured 5th place among 100 participants in my college hackathon, Techstorm 2.0.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-full border-2 border-ink bg-card px-3 py-0.5 text-sm font-bold text-ink">
                5th place
              </span>
              <span className="rounded-full border-2 border-ink bg-sky px-3 py-0.5 text-sm font-medium text-ink">
                100 participants
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
