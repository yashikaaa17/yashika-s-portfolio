import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type PreviewSlotProps = {
  fileName: string
  image?: { src: string; alt: string }
  dark?: boolean
  className?: string
}

export function PreviewSlot({ fileName, image, dark = false, className }: PreviewSlotProps) {
  if (image) {
    return (
      <div className={cn('relative aspect-video overflow-hidden rounded-sm border-2 border-ink', className)}>
        <Image src={image.src || '/placeholder.svg'} alt={image.alt} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex aspect-video flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed p-4 text-center',
        dark ? 'border-primary-foreground/40 bg-ink text-primary-foreground' : 'border-ink/40 bg-secondary bg-grid text-ink',
        className,
      )}
    >
      <span
        className={cn(
          'flex size-10 items-center justify-center rounded-sm border-2',
          dark ? 'border-primary-foreground/60' : 'border-ink bg-card',
        )}
      >
        <ImageIcon className="size-5" aria-hidden="true" />
      </span>
      <span className="font-mono text-xs">{fileName}</span>
      <span className={cn('font-hand text-lg leading-none', dark ? 'text-secondary' : 'text-primary')}>
        {'screenshot coming soon'}
      </span>
    </div>
  )
}
