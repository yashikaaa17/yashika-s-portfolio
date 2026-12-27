import { Megaphone, Mic, Ticket } from 'lucide-react'
import { RetroWindow } from '@/components/about/retro-window'
import { SectionHeading } from '@/components/about/section-heading'

const INTERESTS = ['social media', 'creative communication', 'marketing', 'event organisation', 'working with teams']

export function BeyondCode() {
  return (
    <section aria-labelledby="beyond-title" className="flex flex-col gap-12">
      <div className="flex flex-col gap-5">
        <SectionHeading
          id="beyond-title"
          label="~/off_the_clock"
          title="Not everything is about semicolons!"
          note="my creative & organisational side"
        />
        <ul className="flex flex-wrap gap-2" aria-label="Interests">
          {INTERESTS.map((interest, i) => (
            <li
              key={interest}
              className={`rounded-full border-2 border-ink bg-secondary px-3 py-1 text-sm font-medium transition-transform hover:-translate-y-0.5 hover:rotate-0 ${
                i % 2 === 0 ? '-rotate-2' : 'rotate-2'
              }`}
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid items-start gap-10 md:grid-cols-3 md:gap-6">
        {/* Sticky note */}
        <article className="relative -rotate-2 rounded-sm border-2 border-ink bg-secondary p-6 pt-8 shadow-hard transition-transform duration-300 hover:rotate-0">
          <span
            aria-hidden="true"
            className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 border border-ink/20 bg-card/80"
          />
          <Megaphone className="size-6 text-primary" aria-hidden="true" />
          <h3 className="mt-3 text-2xl font-bold tracking-tight">SCI-MATX</h3>
          <p className="font-hand text-xl text-primary">Social Media & Marketing Executive Committee</p>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
            Interest and involvement in social media, marketing, content and communication.
          </p>
        </article>

        {/* Event ticket */}
        <article className="relative flex overflow-hidden rounded-md border-2 border-ink bg-card shadow-hard transition-transform duration-300 hover:-translate-y-1 md:mt-8">
          <div className="flex flex-1 flex-col gap-3 p-6">
            <span className="w-fit rounded-sm bg-ink px-2 py-0.5 font-mono text-xs text-primary-foreground">
              {'ADMIT: TEAM'}
            </span>
            <h3 className="text-2xl font-bold tracking-tight">Techstorm 3.0</h3>
            <p className="font-hand text-xl text-primary">Judges & PR Team</p>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {"Involved in the college technical fest's Judges and Public Relations team."}
            </p>
          </div>
          <div className="flex w-14 flex-col items-center justify-between border-l-2 border-dashed border-ink bg-primary py-5 text-primary-foreground">
            <Mic className="size-5" aria-hidden="true" />
            <span className="font-mono text-xs [writing-mode:vertical-rl]">{'tech fest'}</span>
            <Ticket className="size-5" aria-hidden="true" />
          </div>
        </article>

        {/* Window card */}
        <RetroWindow
          title="67th_milestone.evt"
          tone="ink"
          className="rotate-2 transition-transform duration-300 hover:rotate-0"
          bodyClassName="flex flex-col gap-3"
        >
          <span className="w-fit rounded-full border-2 border-ink bg-sky px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
            annual fest
          </span>
          <h3 className="text-2xl font-bold tracking-tight">67th Milestone</h3>
          <p className="font-hand text-xl text-primary">Marketing & Outreach Executive Committee</p>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            {"Part of the organising team for my university's annual college festival."}
          </p>
        </RetroWindow>
      </div>
    </section>
  )
}
