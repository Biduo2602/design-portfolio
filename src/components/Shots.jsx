import { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { ui } from '../data/content.js'

// Gallery of design work: first image wide, the rest side by side, click to zoom.
// A shot without `src` is shown as a numbered placeholder until its image is added.
// Optional per shot: `wide` (span both columns), `ratio` (thumbnail aspect ratio),
// `items` (a composite thumbnail whose pieces open one by one in the lightbox).
export default function Shots({ shots }) {
  const { t } = useLang()
  const real = shots.flatMap((s) => s.items ?? (s.src ? [s] : []))
  const [index, setIndex] = useState(null)
  const boxRef = useRef(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + real.length) % real.length), [real.length])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, close, step])

  // Each image starts at its top when browsing a long page.
  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = 0
  }, [index])

  const current = index === null ? null : real[index]
  // Long pages (a whole newsletter email) open full width and scroll, instead of shrinking to the screen height.
  const tall = current && (current.fh || current.h) / (current.fw || current.w) > 1.6

  return (
    <>
      <div className="pv">
        {shots.map((s, i) => {
          const cls = `shot ${i === 0 || s.wide ? 'pv__wide' : ''}`
          const style = s.ratio ? { aspectRatio: s.ratio } : undefined
          if (!s.src) {
            return (
              <div key={i} className={`${cls} shot--empty`} style={style}>
                <span className="shot__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="shot__soon">{t(ui.imageSoon)}</span>
                <span className="shot__caption">{t(s.caption)}</span>
              </div>
            )
          }
          return (
            <button
              key={i}
              type="button"
              className={cls}
              style={style}
              onClick={() => setIndex(real.indexOf(s.items ? s.items[0] : s))}
              aria-label={`${t(s.caption)} — ${t({ en: 'enlarge', vi: 'phóng to' })}`}
            >
              <img src={s.src} alt={t(s.caption)} width={s.w} height={s.h} loading="lazy" />
              <span className="shot__caption">{t(s.caption)}</span>
              <span className="shot__zoom" aria-hidden="true">⤢</span>
            </button>
          )
        })}
      </div>

      {current && (
        <div
          ref={boxRef}
          className={`lightbox${tall ? ' lightbox--tall' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={t(current.caption)}
          onClick={close}
        >
          <figure onClick={(e) => e.stopPropagation()}>
            <img
              key={current.full || current.src}
              src={current.full || current.src}
              alt={t(current.caption)}
              width={current.fw || current.w}
              height={current.fh || current.h}
            />
            <figcaption>
              <span>
                {index + 1}/{real.length} · {t(current.caption)}
              </span>
              <span className="lightbox__nav">
                <button type="button" onClick={() => step(-1)} aria-label="Previous">
                  ←
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next">
                  →
                </button>
                <button type="button" onClick={close} aria-label="Close">
                  ✕
                </button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
