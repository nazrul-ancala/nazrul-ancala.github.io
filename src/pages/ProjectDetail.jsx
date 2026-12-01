import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectShot from '../components/ProjectShot'
import Lightbox from '../components/Lightbox'
import Flow from '../components/Flow'

const textLink =
  'underline underline-offset-4 decoration-hairline hover:decoration-ink transition-colors'

export default function ProjectDetail() {
  const { slug }   = useParams()
  const navigate   = useNavigate()
  const project    = projects.find(p => p.slug === slug)
  const currentIdx = projects.findIndex(p => p.slug === slug)
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null
  const nextProject = currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null
  const [zoom, setZoom] = useState(null)

  // Scroll to top when navigating to a new project
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!project) {
    return (
      <main className="min-h-screen flex flex-col items-start justify-center gap-4 pt-16 max-w-page mx-auto px-6">
        <h1 className="font-heading text-[2.75rem] font-medium">Project not found</h1>
        <Link to="/" className={`text-body-sm font-medium ${textLink}`}>Back to portfolio</Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-paper pt-16">
      <div className="max-w-page mx-auto px-6 pt-8 pb-16">

        <button
          onClick={() => navigate('/')}
          className={`cursor-pointer text-body-sm font-medium text-ink ${textLink}`}
        >
          Back to portfolio
        </button>

        <h1 className="mt-8 font-heading font-medium text-[2.75rem] sm:text-display text-ink">
          {project.title}
        </h1>
        {project.role && <p className="mt-2 text-body-lg font-medium text-ink">{project.role}</p>}

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <li key={tag} className="rounded-tag bg-mist px-3 py-1 text-caption font-medium text-ink">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-button bg-charcoal px-5 py-[9px] text-body-sm font-medium text-white
                         shadow-button hover:bg-ink transition-colors"
            >
              Live demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-button border border-hairline bg-paper px-5 py-[9px] text-body-sm font-medium text-ink
                         hover:border-ink transition-colors"
            >
              View on GitHub
            </a>
          )}
        </div>

        {/* Client projects have no screenshots; skip the empty hero block there */}
        {project.image && (
          <ProjectShot
            image={project.image}
            title={project.title}
            tone="iris"
            className="mt-10 border border-hairline"
          />
        )}

        <div className="mt-16 grid md:grid-cols-12 gap-x-10 gap-y-12">
          <div className="md:col-span-7">
            {project.longDescription.trim().split('\n\n').map((para, i) => (
              <p
                key={i}
                className={`mb-5 max-w-xl ${
                  i === 0 ? 'font-heading text-[1.4375rem] font-medium leading-snug text-ink' : 'text-body-lg text-graphite'
                }`}
              >
                {para.trim().replace(/\s*\n\s*/g, ' ')}
              </p>
            ))}
          </div>

          {project.features.length > 0 && (
            <div className="md:col-span-5">
              <h2 className="font-heading text-heading-sm font-medium">Features</h2>
              <ul className="mt-4">
                {project.features.map(feature => (
                  <li key={feature} className="border-t border-hairline py-3 text-body-sm text-graphite">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {project.flows?.length > 0 && (
          <div className="mt-16">
            <h2 className="font-heading text-heading-sm font-medium mb-6">How it works</h2>
            <div className="flex flex-col gap-10">
              {project.flows.map(flow => <Flow key={flow.title} {...flow} />)}
            </div>
          </div>
        )}

        {project.images.length > 0 && (
          <div className="mt-16">
            <h2 className="font-heading text-heading-sm font-medium mb-6">Screenshots</h2>
            <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
              {project.images.map((img, i) => {
                const src = typeof img === 'string' ? img : img.src
                const caption = typeof img === 'string' ? '' : img.caption
                return (
                  <figure key={src}>
                    <button
                      type="button"
                      onClick={() => setZoom({ src, caption })}
                      aria-label={`View larger: ${caption || `screenshot ${i + 1}`}`}
                      className="group block w-full cursor-zoom-in text-left"
                    >
                      <ProjectShot
                        image={src}
                        title={caption || `${project.title} ${i + 1}`}
                        lazy
                        className="border border-hairline transition-colors group-hover:border-ink"
                      />
                    </button>
                    {caption && (
                      <figcaption className="mt-3 text-body-sm text-slate">{caption}</figcaption>
                    )}
                  </figure>
                )
              })}
            </div>
          </div>
        )}

        {(project.decisions?.length > 0 || project.nextSteps?.length > 0) && (
          <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-12">
            {project.decisions?.length > 0 && (
              <div className="md:col-span-7">
                <h2 className="font-heading text-heading-sm font-medium">Decisions</h2>
                <ul className="mt-4">
                  {project.decisions.map(d => (
                    <li key={d.title} className="border-t border-hairline py-4">
                      <h3 className="text-body-lg font-medium text-ink">{d.title}</h3>
                      <p className="mt-1 max-w-xl text-body-sm text-graphite">{d.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.nextSteps?.length > 0 && (
              <div className="md:col-span-5">
                <h2 className="font-heading text-heading-sm font-medium">Limits and next steps</h2>
                <ul className="mt-4">
                  {project.nextSteps.map(item => (
                    <li key={item} className="border-t border-hairline py-3 text-body-sm text-graphite">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="mt-16 pt-8 border-t border-hairline flex items-start justify-between gap-6">
          {prevProject ? (
            <Link to={`/projects/${prevProject.slug}`} className="group">
              <span className="block text-body-sm text-slate">Previous</span>
              <span className="font-heading text-subheading font-medium group-hover:text-slate transition-colors">
                {prevProject.title}
              </span>
            </Link>
          ) : <div />}

          {nextProject && (
            <Link to={`/projects/${nextProject.slug}`} className="group text-right">
              <span className="block text-body-sm text-slate">Next</span>
              <span className="font-heading text-subheading font-medium group-hover:text-slate transition-colors">
                {nextProject.title}
              </span>
            </Link>
          )}
        </div>

      </div>

      <Lightbox image={zoom} onClose={() => setZoom(null)} />
    </main>
  )
}
