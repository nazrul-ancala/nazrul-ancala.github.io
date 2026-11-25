import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

// Fill colours for projects that have no screenshot yet. Never two vivid fills side by side.
const placeholderDeck = ['iris', 'wine', 'orchid']

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      description="Three web systems I built end to end."
      tone="mist"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            tone={placeholderDeck[i % placeholderDeck.length]}
            {...project}
          />
        ))}
      </div>
    </Section>
  )
}
