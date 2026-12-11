import { Rich, useLang } from '../i18n.jsx'
import { experience } from '../data/content.js'

export default function Experience() {
  const { t } = useLang()
  return (
    <section className="section exp">
      {experience.map((job, k) => (
        <article className="exp__item reveal" key={k}>
          <div className="exp__meta">
            <p className="kicker">{t(job.when)}</p>
            <h3 className="h-display exp__role">{t(job.role)}</h3>
            <p className="exp__company">{t(job.company)}</p>
            <p className="exp__place">{t(job.place)}</p>
          </div>
          <div className="exp__body">
            <ul className="bullets">
              {job.points.map((p, i) => (
                <li key={i}>
                  <Rich text={t(p)} />
                </li>
              ))}
            </ul>
            <ul className="pills">
              {job.tags.map((tag) => (
                <li className="pill" key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  )
}
