import { PixelArt } from '@/components/pixel-art'
import { RetroWindow } from '@/components/about/retro-window'

export function ClosingNote() {
  return (
    <div className="relative grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
      <PixelArt shape="star" pixel={3} className="absolute -top-6 left-[40%] text-primary" />
      <PixelArt shape="star" pixel={4} className="absolute -bottom-4 right-[45%] hidden text-ink/70 md:block" />

      <figure className="relative -rotate-1 rounded-sm border-2 border-ink bg-card p-8 shadow-hard-lg transition-transform duration-300 hover:rotate-0 sm:p-10">
        <span
          aria-hidden="true"
          className="absolute -top-3 left-10 h-6 w-24 -rotate-6 border border-ink/20 bg-sky/80"
        />
        <blockquote className="font-hand text-3xl leading-snug text-ink sm:text-4xl">
          {'Still learning, still building, still figuring things out. '}
          <span className="text-primary">{'And honestly, loving the process.'}</span>
        </blockquote>
        <figcaption className="mt-4 font-hand text-2xl text-muted-foreground">{'— Yashika'}</figcaption>
        <PixelArt shape="cursor" pixel={4} className="absolute -bottom-6 right-8 text-ink" />
      </figure>

      <RetroWindow title="terminal" tone="ink" className="bg-ink" bodyClassName="font-mono text-sm leading-relaxed text-primary-foreground">
        <p>
          <span className="text-sky">{'yashika@bmu'}</span>
          {':~$ whoami'}
        </p>
        <p className="text-primary-foreground/80">{'> student, builder, organiser'}</p>
        <p className="mt-2">
          <span className="text-sky">{'yashika@bmu'}</span>
          {':~$ status'}
        </p>
        <p className="text-primary-foreground/80">{'> learning... (forever)'}</p>
        <p className="mt-2 flex items-center gap-1">
          <span className="text-sky">{'yashika@bmu'}</span>
          {':~$'}
          <span className="animate-blink inline-block h-4 w-2 bg-primary-foreground" aria-hidden="true" />
        </p>
      </RetroWindow>
    </div>
  )
}
