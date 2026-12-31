
import Link from 'next/link'
import { PixelArt } from '@/components/pixel-art'
import { Squiggle } from '@/components/doodles'

const LINKS = [
  {href:'/', label:'Home'},
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/contact', label: 'Contact' },
]

export function SiteNav() {
  return (
    <header className="relative z-20 border-b-2 border-ink bg-card">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8"
      >
        <Link
          href="/"
          className="group flex items-center gap-2 self-start"
          aria-label="Yashika Choudhary, home"
        >
          <span className="flex size-9 items-center justify-center rounded-sm border-2 border-ink bg-primary text-primary-foreground shadow-hard-sm transition-transform group-hover:-rotate-6">
            <PixelArt shape="heart" pixel={3} />
          </span>
          <span className="text-lg font-bold tracking-tight">
            yashika<span className="text-primary">.exe</span>
          </span>
        </Link>

        <ul className="flex items-center gap-1 text-sm font-medium sm:gap-2">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group relative flex flex-col items-center rounded-sm px-3 py-1.5 transition-colors hover:bg-secondary focus-visible:bg-secondary"
              >
                <span>{link.label}</span>
                <Squiggle className="absolute -bottom-0.5 h-1.5 w-10 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
