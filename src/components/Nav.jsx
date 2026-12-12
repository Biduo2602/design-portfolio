import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { profile, ui } from '../data/content.js'
import { Download, Sparkle } from './icons.jsx'

const links = ['about', 'skills', 'experience', 'projects', 'contact']

export default function Nav() {
  const { t, lang, toggle } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#top" className="nav__logo" aria-label={profile.name}>
        <Sparkle size={18} />
        <span>{profile.shortName.toUpperCase()}</span>
      </a>

      <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
        {links.map((id) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {t(ui.nav[id])}
          </a>
        ))}
      </nav>

      <div className="nav__actions">
        <button className="lang" onClick={toggle} aria-label="Switch language">
          <span className={lang === 'en' ? 'is-active' : ''}>EN</span>
          <span className={lang === 'vi' ? 'is-active' : ''}>VI</span>
        </button>
        <a className="btn btn--small" href={t(profile.cv)} download>
          <Download /> <span className="hide-sm">{t(ui.downloadCv)}</span>
        </a>
        <button
          className={`burger ${open ? 'is-open' : ''}`}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
