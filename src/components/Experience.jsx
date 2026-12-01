import Section from './Section'

// Source: resume (public/resume.pdf). Keep the two in step.
const entries = [
  {
    date: 'Oct 2026 – Present',
    role: 'Software Developer',
    place: 'Ancala Solution Sdn. Bhd.',
    description:
      'Develop and maintain Laravel web application modules for client systems, from requirements through to deployment. Build features on Oracle databases using stored procedures and Laravel. Debug UAT and production issues, improve query and page performance, and work with project managers and the team to turn client requirements into technical solutions.',
  },
  {
    date: 'Oct 2025 – Sep 2026',
    role: 'Laravel Developer (PROTÉGÉ Programme)',
    place: 'Ancala Solution Sdn. Bhd.',
    description:
      'Developed and maintained backend modules in Laravel, PHP and MySQL for client web applications, and designed RESTful APIs for frontend integration. Debugged issues, improved performance, turned client requirements into technical solutions, and took part in testing, deployment and maintenance.',
  },
  {
    date: 'Oct 2021 – Oct 2025',
    role: 'Bachelor of Computer Science (Software Engineering) with Honours',
    place: 'Universiti Malaysia Pahang Al-Sultan Abdullah',
  },
  {
    date: 'Aug 2020 – Jun 2021',
    role: 'Matriculation Certificate',
    place: 'Kolej Matrikulasi Kejuruteraan Kedah',
  },
]

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      description="Work and education."
      action={{ label: 'Download resume (PDF)', href: '/resume.pdf', external: true }}
    >
      <ol>
        {entries.map(entry => (
          <li
            key={entry.role}
            className="grid gap-x-8 gap-y-1 border-t border-hairline py-6 sm:grid-cols-4 first:border-t-0 first:pt-0"
          >
            <p className="text-body-sm text-slate tabular-nums sm:pt-1">{entry.date}</p>
            <div className="sm:col-span-3">
              <h3 className="font-heading text-subheading font-medium text-ink">{entry.role}</h3>
              <p className="text-body-sm text-slate">{entry.place}</p>
              {entry.description && (
                <p className="mt-3 max-w-xl text-body-lg text-graphite">{entry.description}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
