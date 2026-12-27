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
  status?: string
  tech?: string[]
  features?: string[]
  note: string
  links?: { github?: string; demo?: string }
  image?: { src: string; alt: string }
  tone: 'primary' | 'ink' | 'sky'
  className?: string
}

function PendingSlot({ label }: { label: string }) {
  return (
    <p className="rounded-sm border-2 border-dashed border-ink/30 bg-background px-3 py-2 font-mono text-xs text-muted-foreground">
      {label}
    </p>
  )
}

export function ProjectWindow({ project }: { project: Project }) {
  const { links } = project
  const hasLinks = Boolean(links?.github || links?.demo)

  return (
    <article
      aria-labelledby={`${project.id}-title`}
      className={cn(
        'group relative flex flex-col transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0',
        project.className,
      )}
    >
      <p className="absolute -top-8 right-4 rotate-2 font-hand text-xl text-primary">{project.note}</p>
      <RetroWindow
        title={project.windowTitle}
        tone={project.tone}
        className="flex h-full flex-col transition-shadow duration-300 group-hover:shadow-hard-lg"
        bodyClassName="flex flex-1 flex-col p-0"
      >
        <div className="flex items-center gap-2 border-b-2 border-ink bg-background px-3 py-1.5 font-mono text-xs text-muted-foreground">
          <span className="rounded-sm border border-ink/30 bg-card px-1.5">{'addr'}</span>
          <span className="truncate">{project.path}</span>
        </div>

        <div className="flex flex-1 flex-col gap-6 p-5 md:p-6">
          <PreviewSlot
            fileName={`${project.id}_preview.png`}
            image={project.image}
            dark={project.tone === 'ink'}
            className="transition-transform duration-300 group-hover:scale-[1.01]"
          />

          <div className="flex flex-col items-start gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border-2 border-ink bg-secondary px-2.5 py-0.5 text-xs font-semibold">
                {project.category}
              </span>
              {project.status ? (
                <span className="inline-flex items-center gap-1.5 rounded-sm border-2 border-ink bg-card px-2 py-0.5 font-mono text-xs">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {project.status}
                </span>
              ) : null}
            </div>
            <h3 id={`${project.id}-title`} className="text-balance text-3xl font-bold tracking-tight">
              {project.title}
            </h3>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground">{project.description}</p>
          </div>

          {project.tech ? (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs text-muted-foreground">{'built_with:'}</span>
              {project.tech.length > 0 ? (
                <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-sm border-2 border-ink bg-card px-2 py-0.5 font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : (
                <PendingSlot label="// tech stack to be added" />
              )}
            </div>
          ) : null}

          {project.features ? (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs text-muted-foreground">{'key_features:'}</span>
              {project.features.length > 0 ? (
                <ul className="flex flex-col gap-1.5 text-sm leading-relaxed">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="font-mono text-primary" aria-hidden="true">
                        {'>'}
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              ) : (
                <PendingSlot label="// key features to be added" />
              )}
            </div>
          ) : null}

          {hasLinks ? (
            <div className="mt-auto flex flex-wrap gap-3 border-t-2 border-dashed border-ink/20 pt-4">
              {links?.github ? <ProjectLink label="GitHub" href={links.github} icon={FolderGit2} /> : null}
              {links?.demo ? (
                <ProjectLink label="Live Demo" href={links.demo} icon={ExternalLink} variant="primary" />
              ) : null}
            </div>
          ) : null}
        </div>
      </RetroWindow>
    </article>
  )
}
