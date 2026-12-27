import { SectionHeading } from '@/components/about/section-heading'
import { PixelArt } from '@/components/pixel-art'
import { type Project, ProjectWindow } from '@/components/projects/project-window'

// Add real URLs to `github` / `demo` (or an `image`) when they exist; empty ones render as "(soon)".
const PROJECTS: Project[] = [
  {
    id: 'ai_wardrobe',
    windowTitle: 'ai_wardrobe.exe',
    path: 'C:\\projects\\ai_wardrobe\\',
    title: 'AI Wardrobe',
    category: 'Web Development',
    description:
      'A wardrobe and styling web application that combines technology with fashion and outfit discovery.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    note: 'fashion, but make it code',
    links: { showGithub: true, showDemo: true },
    tone: 'primary',
    className: 'lg:col-span-7 lg:-rotate-1',
  },
  {
    id: 'backend_dev',
    windowTitle: 'backend_dev.sh',
    path: 'C:\\projects\\backend_dev\\',
    title: 'Backend Development',
    category: 'Backend Development',
    description:
      'Backend development work involving user authentication, database schemas, API development and CRUD operations.',
    tech: ['Node.js', 'Express.js', 'MongoDB Atlas'],
    note: 'where the real magic hides',
    links: { showGithub: true },
    tone: 'ink',
    className: 'lg:col-span-5 lg:mt-16 lg:rotate-1',
  },
  {
    id: 'quantum_llm',
    windowTitle: 'quantum_llm.research',
    path: 'C:\\projects\\research\\quantum_llm\\',
    title: 'Quantum + LLM Project',
    category: 'Academic / AI Research',
    description:
      'Symmetry-Protected Quantum Neural Network Adapters for Parameter-Efficient LLM Fine-Tuning.',
    note: 'big words, bigger curiosity',
    tone: 'sky',
    layout: 'wide',
    className: 'lg:col-span-10 lg:col-start-2 lg:-rotate-[0.5deg]',
  },
]

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative scroll-mt-4 overflow-hidden border-t-2 border-ink bg-grid"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="projects-title"
            label={'C:\\projects\\'}
            title="Things I've been building"
            note="a peek inside my brain.exe"
          />
          <div className="flex items-center gap-3 self-start rounded-sm border-2 border-ink bg-card px-3 py-2 font-mono text-xs shadow-hard-sm md:self-auto">
            <PixelArt shape="sparkle" pixel={2} className="text-primary" />
            <span>{`${PROJECTS.length} items`}</span>
            <span className="text-muted-foreground">{'· sorted by: curiosity'}</span>
          </div>
        </div>

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          {PROJECTS.map((project) => (
            <ProjectWindow key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
