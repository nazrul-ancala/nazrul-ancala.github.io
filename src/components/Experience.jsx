import Section from './Section'

// Source: resume (public/resume.pdf). Keep the two in step.
const entries = [
  {
    date: 'Oct 2025 – Present',
    role: 'Laravel Developer (PROTÉGÉ Programme)',
    place: 'Ancala Solution Sdn. Bhd.',
    description:
      'Develop and maintain backend modules in Laravel, PHP and MySQL for client web applications, and design RESTful APIs for frontend integration. Debug issues, improve performance, turn client requirements into technical solutions, and take part in testing, deployment and maintenance.',
  },
  {
    date: 'Mar 2025 – Aug 2025',
    role: 'System Engineer Intern',
    place: 'Beyond2U Sdn. Bhd.',
    description:
      'Supported deployment of Windows-based computer systems for government sector projects: OS imaging, software installation, hardware configuration and asset tagging. Configured user accounts and basic network connectivity, troubleshot deployment issues and kept the deployment documentation up to date.',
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
