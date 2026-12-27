import { cn } from '@/lib/utils'

type DoodleProps = { className?: string }

export function CurlyArrow({ className }: DoodleProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 60" fill="none" className={cn('stroke-current', className)}>
      <path d="M4 8c18-6 40 0 44 16 3 12-10 18-16 10-6-8 6-18 20-12 10 4 16 14 20 28" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M62 44l11 7 2-13" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function StraightArrow({ className }: DoodleProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 70 40" fill="none" className={cn('stroke-current', className)}>
      <path d="M66 6C46 4 20 12 8 32" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M6 20l2 13 12-3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Squiggle({ className }: DoodleProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 12" fill="none" preserveAspectRatio="none" className={cn('stroke-current', className)}>
      <path d="M2 7c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0 14 6 22 0" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
