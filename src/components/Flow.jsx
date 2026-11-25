// A short sequence of steps, each with who does it. Wraps to a list on phones.
export default function Flow({ title, steps, note }) {
  return (
    <figure>
      <figcaption className="mb-3 text-body-lg font-medium text-ink">{title}</figcaption>

      <ol className="grid gap-2 sm:grid-cols-2 md:grid-flow-col md:auto-cols-fr md:grid-cols-none">
        {steps.map((step, i) => (
          <li
            key={`${step.who}-${step.label}`}
            className="relative rounded-card border border-hairline bg-mist p-3
                       md:after:absolute md:after:-right-[7px] md:after:top-1/2 md:after:z-10 md:after:-translate-y-1/2
                       md:after:text-slate md:after:content-['›'] md:last:after:hidden"
          >
            <p className="text-caption text-slate">
              <span className="sr-only">Step {i + 1}: </span>
              {step.who}
            </p>
            <p className="mt-0.5 text-body-sm font-medium text-ink">{step.label}</p>
          </li>
        ))}
      </ol>

      {note && <p className="mt-3 max-w-2xl text-body-sm text-slate">{note}</p>}
    </figure>
  )
}
