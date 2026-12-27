import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  label: string
  title: string
  note?: string
  className?: string
}

export function SectionHeading({ id, label, title, note, className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col items-start gap-3', className)}>
      <span className="rounded-sm border-2 border-ink bg-card px-2 py-0.5 font-mono text-xs shadow-hard-sm">{label}</span>
      <h2 id={id} className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {note ? <p className="-rotate-1 font-hand text-2xl leading-none text-primary">{note}</p> : null}
    </div>
  )
}
