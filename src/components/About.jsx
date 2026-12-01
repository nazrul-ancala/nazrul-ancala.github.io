import Section from './Section'

export default function About() {
  return (
    <Section id="about" title="About" description="Who I am and how I work.">
      <p className="max-w-3xl font-heading text-[1.5rem] md:text-[1.75rem] font-medium leading-snug text-ink">
        I&apos;m a Software Engineering graduate in Selangor, Malaysia, with hands-on experience
        building backend web applications with Laravel, PHP, MySQL and RESTful APIs.
      </p>
      <p className="mt-6 max-w-xl text-body-lg text-slate">
        I work as a Software Developer, building Laravel web applications for clients. I started
        in the PROTÉGÉ Programme and moved into the role at the same company. My work covers
        feature development, debugging, database design and client-driven web applications. My
        foundation is backend development, database optimization and software engineering
        principles.
      </p>
    </Section>
  )
}
