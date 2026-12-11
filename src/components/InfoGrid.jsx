import { useLang } from '../i18n.jsx'
import { education, interests, languages, leadership, profile, skillGroups, techTiles, ui } from '../data/content.js'
import { Arrow, Code, LinkedIn, Mail, Phone, Pin, Sparkle } from './icons.jsx'
import EmailMenu from './EmailMenu.jsx'

const Heading = ({ children }) => (
  <h3 className="h-section">
    {children} <Sparkle size={18} />
  </h3>
)

export default function InfoGrid() {
  const { t } = useLang()

  return (
    <section className="info section" id="skills">
      <div className="info__col reveal">
        <Heading>{t(ui.contactTitle)}</Heading>
        <ul className="contact-list">
          <li>
            <Mail /> <EmailMenu variant="link" placement="bottom" />
          </li>
          <li>
            <Phone /> <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
          <li>
            <LinkedIn /> <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedinLabel}</a>
          </li>
          <li>
            <Code /> <a href={profile.devPortfolio} target="_blank" rel="noreferrer">{profile.devPortfolioLabel}</a>
          </li>
          <li>
            <Pin /> <span>{t(profile.location)}</span>
          </li>
        </ul>

        <Heading>{t(ui.techTitle)}</Heading>
        <ul className="tiles">
          {techTiles.map((tile) => (
            <li key={tile.name} className="tile">
              <img className="tile__logo" src={tile.icon} alt="" width="44" height="44" loading="lazy" />
              <span className="tile__name">{tile.name}</span>
            </li>
          ))}
        </ul>
        <div className="skill-groups">
          {skillGroups.map((g) => (
            <div key={g.title.en} className="skill-group">
              <p className="skill-group__title">{t(g.title)}</p>
              <ul className="pills">
                {g.items.map((s) => (
                  <li key={s} className="pill">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      <div className="info__col reveal">
        <Heading>{t(ui.educationTitle)}</Heading>
        <div className="edu">
          <p className="edu__degree">{t(education.degree)}</p>
          <p className="edu__school">{t(education.school)}</p>
          <p className="edu__meta">{t(education.graduated)}</p>
          <p className="edu__meta">{t(education.gpa)}</p>
          <ul className="pills pills--soft">
            {education.coursework.map((c) => (
              <li key={c.en} className="pill">{t(c)}</li>
            ))}
          </ul>
        </div>

        <Heading>{t(ui.leadershipTitle)}</Heading>
        <ul className="timeline">
          {leadership.map((item, i) => (
            <li key={i}>
              <div className="timeline__left">
                <strong>{t(item.title)}</strong>
                <span>{t(item.when)}</span>
              </div>
              <div className="timeline__right">
                <strong>{t(item.org)}</strong>
                <p>{t(item.note)}</p>
              </div>
            </li>
          ))}
        </ul>
        <a className="btn btn--small info__dev" href={profile.devPortfolio} target="_blank" rel="noreferrer">
          <Code /> {t(ui.devPortfolioCta)} <Arrow />
        </a>

        <div className="info__split">
          <div>
            <Heading>{t(ui.languagesTitle)}</Heading>
            <dl className="lang-list">
              {languages.map((l, i) => (
                <div key={i}>
                  <dt>{t(l.name)}</dt>
                  <dd>{t(l.level)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <Heading>{t(ui.interestsTitle)}</Heading>
            <ul className="pills pills--outline">
              {interests.map((x) => (
                <li key={x.en} className="pill">{t(x)}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
