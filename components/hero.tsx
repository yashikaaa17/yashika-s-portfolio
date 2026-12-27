import { ArrowRight, Mail } from 'lucide-react'
import { PhotoWindow } from '@/components/photo-window'
import { PixelArt } from '@/components/pixel-art'
import { Squiggle } from '@/components/doodles'

const STICKERS = ['curious by default', 'builds for fun', 'asks "why?" a lot']

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-grid">
      <PixelArt shape="star" pixel={5} className="absolute left-[6%] top-10 hidden text-primary md:block" />
      <PixelArt shape="star" pixel={3} className="absolute right-[8%] top-16 text-ink/70" />
      <PixelArt shape="smile" pixel={4} className="absolute bottom-10 left-[46%] hidden text-primary/70 lg:block" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <div className="flex flex-col items-start gap-7">
          <p className="flex items-center gap-2 rounded-sm border-2 border-ink bg-card px-3 py-1 font-mono text-xs shadow-hard-sm">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            <span>{'C:\\> hello_world.exe'}</span>
            <span className="animate-blink inline-block h-3.5 w-1.5 bg-ink" aria-hidden="true" />
          </p>

          <div className="flex flex-col gap-3">
            <h1 id="hero-title" className="text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              {"Hey, I'm "}
              <span className="relative inline-block text-primary">
                Yashika!
                <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-primary" />
              </span>
            </h1>
            <p className="-rotate-1 font-hand text-2xl text-muted-foreground sm:text-3xl">
              {'writing code, breaking it, & learning why.'}
            </p>
          </div>

          <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {
              "I'm a B.Tech Computer Science student and aspiring developer who loves turning half-formed ideas into things you can actually click on. This little corner of the internet is my digital scrapbook — part portfolio, part notebook, all curiosity."
            }
          </p>

          <ul className="flex flex-wrap gap-2" aria-label="A few things about me">
            {STICKERS.map((sticker, i) => (
              <li
                key={sticker}
                className={`rounded-full border-2 border-ink bg-secondary px-3 py-1 text-sm font-medium transition-transform hover:-translate-y-0.5 hover:rotate-0 ${
                  i % 2 === 0 ? '-rotate-2' : 'rotate-2'
                }`}
              >
                {sticker}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md border-2 border-ink bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-hard transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--ink)] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              Explore my projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-card px-6 py-3 font-semibold text-foreground transition-all hover:bg-secondary active:translate-y-0.5"
            >
              <Mail className="size-4" aria-hidden="true" />
              Say hello
            </a>
            <span className="hidden -rotate-3 font-hand text-xl text-primary sm:inline">{'<- pick one :)'}</span>
          </div>
        </div>

        <PhotoWindow />
      </div>

      <div className="border-y-2 border-ink bg-ink py-2 text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 font-mono text-xs md:px-8">
          <span>{'> status: learning something new'}</span>
          <span className="hidden sm:inline">{'> mood: curious'}</span>
          <span>{'> scroll for more ↓'}</span>
        </div>
      </div>
    </section>
  )
}
