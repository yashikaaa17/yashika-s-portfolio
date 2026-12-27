import { ExternalLink, FolderGit2 } from 'lucide-react'
import { RetroWindow } from '@/components/about/retro-window'
import { PreviewSlot } from '@/components/projects/preview-slot'
import { ProjectLink } from '@/components/projects/project-link'
import { cn } from '@/lib/utils'

export type Project = {
  id: string
  windowTitle: string
  path: string
  title: string
  category: string
  description: string
  tech?: string[]
  note: string
  links?: { github?: string; demo?: string; showGithub?: boolean; showDemo?: boolean }
  image?: { src: string; alt: string }
  tone: 'primary' | 'ink' | 'sky'
  layout?: 'stacked' | 'wide'
  className?: string
}

export function ProjectWindow({ project }: { project: Project }) {
  const { links, layout = 'stacked' } = project
  const hasLinks = links?.showGithub || links?.showDemo

  return (
    <article
      aria-labelledby={`${project.id}-title`}
      className={cn('group relative transition-transform duration-300 hover:-translate-y-1 hover:rotate-0', project.className)}
    >
      <p className="absolute -top-8 right-4 rotate-2 font-hand text-xl text-primary">{project.note}</p>
      <RetroWindow
        title={project.windowTitle}
        tone={project.tone}
        className="transition-shadow duration-300 group-hover:shadow-hard-lg"
        bodyClassName="p-0"
      >
        <div className="flex items-center gap-2 border-b-2 border-ink bg-background px-3 py-1.5 font-mono text-xs text-muted-foreground">
          <span className="rounded-sm border border-ink/30 bg-card px-1.5">{'addr'}</span>
          <span className="truncate">{project.path}</span>
        </div>

        <div className={cn('grid gap-5 p-5', layout === 'wide' && 'md:grid-cols-2 md:items-center md:gap-8')}>
          <PreviewSlot
            fileName={`${project.id}_preview.png`}
            image={project.image}
            dark={project.tone === 'ink'}
          />

          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-start gap-2">
              <span className="rounded-full border-2 border-ink bg-secondary px-2.5 py-0.5 text-xs font-semibold">
                {project.category}
              </span>
              <h3 id={`${project.id}-title`} className="text-balance text-2xl font-bold tracking-tight">
                {project.title}
              </h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.description}</p>
            </div>

            {project.tech ? (
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs text-muted-foreground">{'built_with:'}</span>
                <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-sm border-2 border-ink bg-card px-2 py-0.5 font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {hasLinks ? (
              <div className="flex flex-wrap gap-3 border-t-2 border-dashed border-ink/20 pt-4">
                {links?.showGithub ? <ProjectLink label="GitHub" href={links.github} icon={FolderGit2} /> : null}
                {links?.showDemo ? (
                  <ProjectLink label="Live Demo" href={links.demo} icon={ExternalLink} variant="primary" />
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </RetroWindow>
    </article>
  )
}
