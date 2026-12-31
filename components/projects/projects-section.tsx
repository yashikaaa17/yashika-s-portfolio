import { SectionHeading } from '@/components/about/section-heading'
import { PixelArt } from '@/components/pixel-art'
import { type Project, ProjectWindow } from '@/components/projects/project-window'

// GitHub / Live Demo buttons appear only once a real URL is set in `links`.
// Add `image: { src: '/images/<file>.png', alt: '...' }` to replace a screenshot placeholder.
// An empty `tech` or `features` array shows a "to be added" placeholder.
const PROJECTS: Project[] = [

  {
    id: 'ai_wardrobe',
    windowTitle: 'ai_wardrobe.exe',
    path: 'C:\\projects\\ai_wardrobe\\',
    title: 'AI Wardrobe',
    category: 'Web Development',
    status: 'Group Project',
    description:
      'A wardrobe and styling web application that combines technology with fashion, helping users explore outfits and manage their personal wardrobes.',
    image: {
      src: '/images/ai_wardrobe.png',
      alt: 'AI Wardrobe project screenshot',
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Contributed to frontend development across multiple pages.',
      'Played a major role in developing the Explore My Style page.',
      'Worked on UI/UX design and interactive elements using JavaScript.',
      'Helped create a consistent and user-friendly interface.',
    ],

    links: {
      github: 'https://github.com/yashikaaa17/AI-WARDROBE',
      demo: '',
    },
    tone: 'primary',
    className: 'lg:-rotate-1',
  },

  {
    id: 'presentation_controller',
    windowTitle: 'presentation_controller.exe',
    path: 'C:\\projects\\presentation_controller\\',
    title: 'Presentation Controller',
    category: 'Software Development',
    status: 'solo build',
    description: 'A project I independently built to control presentations.',
    image: {
      src: '/images/presentation_controller2.png',
      alt: 'Presentation controller project screenshot',
    },

    tech: ['Python', 'OpenCV', 'MediaPipe', 'AppleScript'],
    features: ['Real-time hand gesture recognition.',
      'Gesture-based slide navigation.',
      'Digital laser pointer using hand tracking.',
      'Zoom control through hand gestures.',],
    links: { github: 'https://github.com/yashikaaa17/macOS-gesture-presentation-controller', demo: '' },
    tone: 'ink',
    className: 'lg:mt-12 lg:rotate-1',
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

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-10">
          {PROJECTS.map((project) => (
            <ProjectWindow key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
