export default function Section({ id, title, description, action, tone = 'paper', children }) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 py-16 ${tone === 'mist' ? 'bg-mist' : 'bg-paper'}`}
    >
      <div className="max-w-page mx-auto px-6">

        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <h2 className="font-heading text-heading-sm font-medium text-ink">{title}</h2>
            {description && <p className="mt-1 text-body-sm text-slate">{description}</p>}
          </div>
          {action && (
            <a
              href={action.href}
              {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="shrink-0 text-body-sm font-medium text-graphite underline underline-offset-4 decoration-hairline
                         hover:text-ink hover:decoration-ink transition-colors"
            >
              {action.label}
            </a>
          )}
        </div>

        {children}
      </div>
    </section>
  )
}
