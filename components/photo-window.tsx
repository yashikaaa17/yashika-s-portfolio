import Image from 'next/image'
import { CurlyArrow, StraightArrow } from '@/components/doodles'
import { PixelArt } from '@/components/pixel-art'

export function PhotoWindow() {
  return (
    <div className="relative mx-auto w-full max-w-sm px-6 pb-14 pt-10 sm:max-w-md">
      <p className="absolute -top-1 left-0 -rotate-6 font-hand text-2xl leading-none text-primary sm:-left-6">
        {"that's me!"}
      </p>
      <CurlyArrow className="absolute left-6 top-6 w-14 rotate-12 text-primary sm:left-2" />

      <div className="group relative rotate-2 transition-transform duration-300 hover:rotate-0">
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 border border-ink/20 bg-sky/80"
        />

        <figure className="overflow-hidden rounded-md border-2 border-ink bg-card shadow-hard-lg">
          <div className="flex items-center justify-between border-b-2 border-ink bg-primary px-3 py-1.5 text-primary-foreground">
            <span className="font-mono text-xs tracking-wide">yashika_irl.jpg</span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="size-3 border-2 border-primary-foreground" />
              <span className="size-3 border-2 border-primary-foreground bg-primary-foreground" />
            </span>
          </div>
          <div className="relative aspect-[4/5] bg-secondary">
            <div className="absolute inset-2 overflow-hidden">
              <Image
                src="/images/yashika.jpg"
                alt="Yashika Choudhary in a black suit, leaning against a wall of orange panels"
                fill
                priority
                sizes="(max-width: 640px) 80vw, 420px"
                className="origin-[51%_58%] scale-[1.75] object-cover"
              />
            </div>
          </div>
          <figcaption className="flex items-center justify-between border-t-2 border-ink px-3 py-2 font-mono text-xs text-muted-foreground">
            <span>1 of 1 · 100%</span>
            <span className="font-hand text-lg leading-none text-ink">fueled by chai</span>
          </figcaption>
        </figure>

        <span className="absolute -right-4 -top-5 rotate-12 rounded-full border-2 border-ink bg-card px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-hard-sm transition-transform group-hover:rotate-0">
          B.Tech CSE
        </span>
        <PixelArt shape="sparkle" pixel={4} className="absolute -bottom-5 -left-5 text-primary" />
      </div>

      <div className="absolute -right-2 bottom-0 flex items-end gap-1 sm:-right-10">
        <StraightArrow className="mb-6 w-12 text-ink" />
        <p className="max-w-32 rotate-3 font-hand text-xl leading-tight text-ink">
          probably thinking about a bug
        </p>
      </div>
    </div>
  )
}
