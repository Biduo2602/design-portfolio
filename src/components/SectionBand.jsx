import { useLang } from '../i18n.jsx'
import { Badges, Sparkle } from './icons.jsx'

// Full-width blue cover band with a huge condensed title — the reference's chapter divider.
export default function SectionBand({ id, title }) {
  const { t } = useLang()
  return (
    <section className="band" id={id}>
      <Sparkle size={56} className="band__spark" />
      <h2 className="band__title">{t(title)}</h2>
      <div className="band__footer">
        <Badges />
        <span className="band__line" />
      </div>
    </section>
  )
}
