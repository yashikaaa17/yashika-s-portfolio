import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type ProjectLinkProps = {
  label: string
  href?: string
  icon: LucideIcon
  variant?: 'primary' | 'outline'
}

export function ProjectLink({ label, href, icon: Icon, variant = 'outline' }: ProjectLinkProps) {
  const base = 'inline-flex items-center gap-2 rounded-sm border-2 px-3 py-1.5 text-sm font-semibold'

  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={cn(base, 'cursor-not-allowed border-dashed border-ink/40 text-muted-foreground')}
      >
        <Icon className="size-4" aria-hidden="true" />
        {label}
        <span className="font-mono text-xs font-normal">{'(soon)'}</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        base,
        'border-ink shadow-hard-sm transition-transform hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
        variant === 'primary' ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground',
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      {label}
    </a>
  )
}
