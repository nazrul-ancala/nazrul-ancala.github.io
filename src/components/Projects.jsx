import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

// Fill colours for projects without a screenshot (the two client projects come first,
// side by side in the 2-column grid). Never two vivid fills side by side.
const placeholderDeck = ['iris', 'orchid', 'wine']

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      description="Client systems from my work at Ancala, and projects of my own."
      tone="mist"
    >
      <div className="grid gap-6 md:grid-cols-2">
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
