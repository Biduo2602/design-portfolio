import { useState } from 'react'
import { useLang } from '../i18n.jsx'
import { about, profile, ui } from '../data/content.js'
import { Badges } from './icons.jsx'

export default function About() {
  const { t } = useLang()
  const [hasPhoto, setHasPhoto] = useState(true)

  return (
    <section className="about section" id="about">
      <div className="about__corner">
        <Badges />
      </div>

      <div className="about__grid">
        <div className="about__photo reveal">
          <div className="about__blob" aria-hidden="true" />
          {hasPhoto ? (
            <img
              src={profile.avatar}
              alt={`${profile.name} — portrait`}
              width="576"
              height="720"
              loading="lazy"
              onError={() => setHasPhoto(false)}
            />
          ) : (
            <div className="about__initials" aria-label={profile.name}>
              {profile.initials}
            </div>
          )}
          <div className="about__chip">
            <span className="dot" /> {t(profile.role)}
          </div>
        </div>

        <div className="about__body reveal">
          <h2 className="h-display about__title">{t(ui.aboutTitle)}</h2>
          <p className="about__text">{t(about.text)}</p>
          <dl className="about__points">
            {about.points.map((pt) => (
              <div key={pt.label.en}>
                <dt>{t(pt.label)}</dt>
                <dd>{t(pt.text)}</dd>
              </div>
            ))}
          </dl>
          <span className="about__rule" />
          <ul className="stats">
            {about.stats.map((s, i) => (
              <li key={i}>
                <strong>
                  {s.value}
                  <small>{t(s.unit)}</small>
                </strong>
                <span>{t(s.label)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
