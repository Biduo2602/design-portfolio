import { useLang } from '../i18n.jsx'
import { profile, ui } from '../data/content.js'
import { Code, Download, LinkedIn, Sparkle } from './icons.jsx'
import Marquee from './Marquee.jsx'
import EmailMenu from './EmailMenu.jsx'

export default function Contact() {
  const { t } = useLang()
  return (
    <footer className="contact" id="contact">
      <div className="contact__inner">
        <Sparkle size={48} className="contact__spark" />
        <h2 className="contact__title">
          <span>{t(ui.contactBandTop)}</span>
          <span className="contact__outline">{t(ui.contactBandBottom)}</span>
        </h2>
        <p className="contact__text">{t(ui.contactText)}</p>

        <div className="contact__actions">
          <EmailMenu />
          <a className="btn btn--ghost" href={t(profile.cv)} download>
            <Download /> {t(ui.downloadCv)}
          </a>
        </div>

        <ul className="contact__links">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedIn /> LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.devPortfolio} target="_blank" rel="noreferrer">
              <Code /> {t(ui.devPortfolioCta)}
            </a>
          </li>
          <li>
            <EmailMenu variant="link" />
          </li>
          <li>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
        </ul>
      </div>

      <Marquee variant="marquee--footer" />
      <div className="contact__bottom">
        <span>© {profile.year} {profile.name}</span>
        <span>{t(ui.rights)}</span>
        <a href="#top">{t(ui.backToTop)} ↑</a>
      </div>
    </footer>
  )
}
