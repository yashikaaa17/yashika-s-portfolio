import { cn } from '@/lib/utils'

type RetroWindowProps = {
  title: string
  children: React.ReactNode
  tone?: 'primary' | 'ink' | 'sky'
  className?: string
  bodyClassName?: string
}

const TITLE_BAR = {
  primary: 'bg-primary text-primary-foreground',
  ink: 'bg-ink text-primary-foreground',
  sky: 'bg-secondary text-secondary-foreground',
}

const CONTROL = {
  primary: 'border-primary-foreground',
  ink: 'border-primary-foreground',
  sky: 'border-ink',
}

export function RetroWindow({ title, children, tone = 'primary', className, bodyClassName }: RetroWindowProps) {
  return (
    <div className={cn('overflow-hidden rounded-md border-2 border-ink bg-card shadow-hard', className)}>
      <div className={cn('flex items-center justify-between gap-3 border-b-2 border-ink px-3 py-1.5', TITLE_BAR[tone])}>
        <span className="truncate font-mono text-xs tracking-wide">{title}</span>
        <span className="flex shrink-0 gap-1" aria-hidden="true">
          <span className={cn('size-3 border-2', CONTROL[tone])} />
          <span className={cn('size-3 border-2', CONTROL[tone])} />
          <span className={cn('size-3 border-2 bg-current', CONTROL[tone])} />
        </span>
      </div>
      <div className={cn('p-5', bodyClassName)}>{children}</div>
    </div>
  )
}
