import { GraduationCap } from 'lucide-react'
import { RetroWindow } from '@/components/about/retro-window'
import { Squiggle } from '@/components/doodles'
import { PixelArt } from '@/components/pixel-art'

const ACADEMICS = [
  { key: 'currently', value: 'B.Tech CSE' },
  { key: 'university', value: 'BML Munjal University' },
  { key: 'year', value: 'Second Year' },
  { key: 'before_this', value: 'Completed school education' },
]

export function AboutIntro() {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="flex flex-col items-start gap-6">
        <span className="rounded-sm border-2 border-ink bg-card px-2 py-0.5 font-mono text-xs shadow-hard-sm">
          {'~/about_me.txt'}
        </span>
        <div className="flex flex-col gap-3">
          <h2 id="about-title" className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            A little more{' '}
            <span className="relative inline-block text-primary">
              about me...
              <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-primary" />
            </span>
          </h2>
          <p className="-rotate-1 font-hand text-2xl text-muted-foreground sm:text-3xl">
            {'the human behind the keyboard :)'}
          </p>
        </div>
        <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {"I'm "}
          <strong className="font-semibold text-foreground">Yashika Choudhary</strong>
          {
            ", a second-year B.Tech Computer Science and Engineering student at BML Munjal University. I enjoy exploring technology, understanding how things work and turning ideas into projects. I'm still discovering my strengths, experimenting with different technologies and learning something new with every project."
          }
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-md lg:mt-10">
        <PixelArt shape="star" pixel={4} className="absolute -right-3 -top-6 text-primary" />
        <RetroWindow
          title="academic_journey.sys"
          className="-rotate-1 transition-transform duration-300 hover:rotate-0"
          bodyClassName="flex flex-col gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-sm border-2 border-ink bg-secondary">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="font-semibold">System properties</span>
              <span className="font-mono text-xs text-muted-foreground">{'user: yashika.c'}</span>
            </div>
          </div>
          <dl className="flex flex-col divide-y-2 divide-dashed divide-ink/20 rounded-sm border-2 border-ink">
            {ACADEMICS.map((item) => (
              <div key={item.key} className="flex flex-col gap-0.5 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <dt className="font-mono text-xs text-muted-foreground">{`${item.key}:`}</dt>
                <dd className="text-sm font-semibold sm:text-right">{item.value}</dd>
              </div>
            ))}
          </dl>
        </RetroWindow>
        <p className="absolute -bottom-9 right-2 rotate-2 font-hand text-xl text-ink">{'currently loading: year 2...'}</p>
      </div>
    </div>
  )
}
