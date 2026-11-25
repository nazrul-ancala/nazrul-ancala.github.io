import { skillGroups, tones } from '../data/skills'

// The site uses a hash router, so a plain #anchor link would be read as a page route.
function scrollTo(e, id) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section id="home" className="hero-wash">
      <div className="max-w-page mx-auto px-6 pt-32 pb-16 text-center">

        <h1 className="font-heading font-medium text-[2.75rem] sm:text-display text-ink">
          <span className="block overflow-hidden pb-[0.1em]">
            <span className="rise">Nazrul Aizad</span>
          </span>
        </h1>

        <div className="settle" style={{ animationDelay: '350ms' }}>
          <p className="mt-2 font-heading text-subheading sm:text-heading-sm text-ink">
            Laravel PHP developer in Malaysia
          </p>
          <p className="mt-4 mx-auto max-w-lg text-body-lg text-graphite">
            I build Laravel web applications, from REST APIs to Blade frontends,
            and write code that stays easy to maintain.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              onClick={(e) => scrollTo(e, 'projects')}
              className="inline-flex items-center rounded-button bg-charcoal px-5 py-[9px] text-body-sm font-medium text-white
                         shadow-button hover:bg-ink transition-colors"
            >
              See projects
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, 'contact')}
              className="inline-flex items-center rounded-button border border-ink/15 bg-paper px-5 py-[9px] text-body-sm font-medium text-ink
                         hover:border-ink transition-colors"
            >
              Contact me
            </a>
          </div>
        </div>

        <ul
          className="settle mt-14 grid gap-2 text-left sm:grid-cols-2 lg:grid-cols-4"
          style={{ animationDelay: '500ms' }}
        >
          {skillGroups.map(group => {
            const t = tones[group.tone]
            return (
              <li key={group.name} className={`flex min-h-[180px] flex-col rounded-card p-4 ${t.bg}`}>
                <h2 className={`font-heading text-subheading sm:text-heading-sm font-medium ${t.fg}`}>
                  {group.name}
                </h2>
                <p className={`mt-1 text-body-sm ${t.muted}`}>{group.items.join(', ')}</p>
                <p className={`mt-auto pt-6 text-caption ${t.muted}`}>
                  {group.items.length} {group.items.length === 1 ? 'tool' : 'tools'}
                </p>
              </li>
            )
          })}
        </ul>

      </div>
    </section>
  )
}
