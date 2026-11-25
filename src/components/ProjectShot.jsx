import { tones } from '../data/skills'

// Full-bleed thumbnail. Without an image it becomes a flat accent card with
// the project name, so the page still reads as finished before screenshots exist.
export default function ProjectShot({ image, title, className = '', lazy = false, tone = 'iris' }) {
  const t = tones[tone] || tones.iris

  return (
    <div className={`overflow-hidden rounded-card bg-mist ${className}`}>
      {image ? (
        <img
          src={image}
          alt={`${title} screenshot`}
          width="1440"
          height="900"
          loading={lazy ? 'lazy' : undefined}
          className="block w-full aspect-[16/10] object-cover object-top"
        />
      ) : (
        <div className={`aspect-[16/10] flex items-end p-4 md:p-6 ${t.bg}`}>
          <span className={`font-heading text-heading-sm md:text-[1.75rem] font-medium leading-tight ${t.fg}`}>
            {title}
          </span>
        </div>
      )}
    </div>
  )
}
