import { useLang } from '../i18n.jsx'
import { profile, ui } from '../data/content.js'
import { Badges } from './icons.jsx'

export default function Hero() {
  const { t } = useLang()

  return (
    <section className="hero" id="top">
      {/* Blue side bulges, as in the reference cover */}
      <svg className="hero__side hero__side--left" viewBox="0 0 200 800" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H70 C230 260 230 540 70 800 H0 Z" />
      </svg>
      <svg className="hero__side hero__side--right" viewBox="0 0 200 800" preserveAspectRatio="none" aria-hidden="true">
        <path d="M200 0 H130 C-30 260 -30 540 130 800 H200 Z" />
      </svg>

      <div className="hero__inner">
        <p className="hero__vertical" aria-hidden="true">
          {t(ui.heroKicker)}
        </p>

        <div className="hero__title-wrap">
          <p className="hero__by">
            <span>{t(ui.heroBy)}</span> {profile.name.toUpperCase()}
          </p>
          <h1 className="hero__title">
            <span className="visually-hidden">
              {profile.name} — {t(profile.role)} portfolio {profile.year}
            </span>
            <span aria-hidden="true" className="hero__row">
              <span className="hero__word">PORT</span>
              <span className="hero__word">20</span>
            </span>
            <span aria-hidden="true" className="hero__row">
              <span className="hero__word">FOLIO</span>
              <span className="hero__word">{profile.year.slice(2)}</span>
            </span>
          </h1>
        </div>
      </div>

      <div className="hero__footer">
        <Badges />
        <span className="hero__line" />
        <p className="hero__meta">
          <span className="dot" /> {t(ui.openToWork)} · {t(profile.location)}
        </p>
      </div>
      <p className="hero__tagline">{t(ui.heroTagline)}</p>
    </section>
  )
}
