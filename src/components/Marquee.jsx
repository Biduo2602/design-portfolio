import { ui } from '../data/content.js'
import { Sparkle } from './icons.jsx'

// Endless navy strip. The track holds the sequence twice and slides by -50%.
export default function Marquee({ items = ui.marquee, variant = '' }) {
  const seq = [...items, ...items, ...items]
  return (
    <div className={`marquee ${variant}`} aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {seq.map((word, i) => (
              <span className="marquee__item" key={i}>
                {word}
                <Sparkle size={14} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
