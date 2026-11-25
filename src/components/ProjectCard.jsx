import { Link } from 'react-router-dom'
import ProjectShot from './ProjectShot'

const textLink =
  'underline underline-offset-4 decoration-hairline hover:decoration-ink transition-colors'

export default function ProjectCard({ slug, title, description, tags, image, cardImage, github, demo, tone }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-hairline bg-paper
                        transition-shadow hover:shadow-nav">

      {/* Image is a second route to the same page, so keep it out of the tab order */}
      <Link to={`/projects/${slug}`} tabIndex={-1} aria-hidden="true" className="block">
        <ProjectShot image={cardImage || image} title={title} tone={tone} className="rounded-none" />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading text-subheading font-medium text-ink">
          <Link to={`/projects/${slug}`} className="hover:text-slate transition-colors">
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-body-sm text-slate">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tags.map(tag => (
            <li key={tag} className="rounded-tag bg-mist px-3 py-1 text-caption font-medium text-ink">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-body-sm font-medium text-ink">
          <Link to={`/projects/${slug}`} className={textLink}>View details</Link>
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={textLink}>
              GitHub
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" className={textLink}>
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
