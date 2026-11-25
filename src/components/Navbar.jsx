import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'About',      id: 'about' },
  { label: 'Projects',   id: 'projects' },
  { label: 'Experience', id: 'experience' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()
  const isHome    = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNavClick(e, id) {
    e.preventDefault()
    setMenuOpen(false)
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      // On a detail page, go back home (user scrolls from there)
      navigate('/')
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-paper border-b border-hairline transition-shadow duration-300 ${
        scrolled ? 'shadow-nav' : ''
      }`}
    >
      <div className="max-w-page mx-auto px-6 h-16 flex items-center justify-between">

        <Link to="/" className="font-heading text-subheading font-semibold text-ink">
          Nazrul Aizad
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map(link => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className="text-body-sm font-medium text-ink hover:text-slate transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="rounded-button bg-charcoal px-4 py-[7px] text-body-sm font-medium text-white shadow-button
                       hover:bg-ink transition-colors"
          >
            Contact
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(prev => !prev)}
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span className={`block h-0.5 bg-ink transition-all duration-300 origin-center ${
            menuOpen ? 'rotate-45 translate-y-2 w-6' : 'w-6'
          }`} />
          <span className={`block h-0.5 bg-ink transition-all duration-300 ${
            menuOpen ? 'opacity-0 w-0' : 'w-6'
          }`} />
          <span className={`block h-0.5 bg-ink transition-all duration-300 origin-center ${
            menuOpen ? '-rotate-45 -translate-y-2 w-6' : 'w-6'
          }`} />
        </button>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${
        menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <ul className="flex flex-col bg-paper border-t border-hairline px-6 py-4 gap-4">
          {[...navLinks, { label: 'Contact', id: 'contact' }].map(link => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="block text-body-lg font-medium text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
