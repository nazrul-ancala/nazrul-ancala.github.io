// Skill groups shown as the card strip in the hero. Source: resume skills list,
// plus PostgreSQL, which the Restaurant Management System project uses.
// `tone` picks the card fill from the accent deck in DESIGN.md.
export const skillGroups = [
  { name: 'Backend',  items: ['PHP', 'Laravel', 'Express.js', 'REST APIs'],                        tone: 'iris' },
  { name: 'Data',     items: ['MySQL', 'PostgreSQL'],                                              tone: 'ink' },
  { name: 'Frontend', items: ['JavaScript', 'React', 'Bootstrap', 'Tailwind CSS', 'WordPress'],    tone: 'orchid' },
  { name: 'Tooling',  items: ['Git & GitHub', 'Docker', 'Postman', 'Basic Linux'],                 tone: 'wine' },
]

// Card fill and the text colour that passes AA on it.
export const tones = {
  iris:   { bg: 'bg-iris',   fg: 'text-white', muted: 'text-white/80' },
  ink:    { bg: 'bg-ink',    fg: 'text-white', muted: 'text-white/75' },
  orchid: { bg: 'bg-orchid', fg: 'text-ink',   muted: 'text-ink/80' },
  wine:   { bg: 'bg-wine',   fg: 'text-white', muted: 'text-white/75' },
  coral:  { bg: 'bg-coral',  fg: 'text-ink',   muted: 'text-ink/80' },
  lime:   { bg: 'bg-lime',   fg: 'text-ink',   muted: 'text-ink/75' },
}
