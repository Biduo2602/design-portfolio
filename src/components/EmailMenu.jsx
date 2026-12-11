import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { profile, ui } from '../data/content.js'
import { Arrow, Mail } from './icons.jsx'

// A plain mailto: link does nothing visible when the visitor has no default mail app
// (common on Windows + webmail). Offer webmail compose links and a copy button instead.
// variant 'button': the big CTA. variant 'link': the address shown as plain text.
// placement 'top' opens above, centred; 'bottom' opens below, left-aligned.
export default function EmailMenu({ variant = 'button', placement = 'top' }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const to = profile.email
  const subject = encodeURIComponent(t(ui.emailSubject))
  const options = [
    { label: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}`, external: true },
    { label: 'Outlook', href: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${subject}`, external: true },
    { label: t(ui.emailApp), href: `mailto:${to}?subject=${subject}` },
  ]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(to)
    } catch {
      const input = document.createElement('input')
      input.value = to
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`email-menu email-menu--${placement}`} ref={ref}>
      <button
        type="button"
        className={variant === 'link' ? 'email-link' : 'btn btn--light'}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {variant === 'link' ? (
          to
        ) : (
          <>
            <Mail /> {t(ui.sayHello)} <Arrow />
          </>
        )}
      </button>

      {open && (
        <div className="email-menu__panel">
          <p className="email-menu__title">{t(ui.emailVia)}</p>
          {options.map((o) => (
            <a
              key={o.label}
              href={o.href}
              {...(o.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              onClick={() => setOpen(false)}
            >
              {o.label}
              <Arrow />
            </a>
          ))}
          <button type="button" onClick={copy} className={copied ? 'is-copied' : ''}>
            <span className="email-menu__addr">{copied ? t(ui.emailCopied) : to}</span>
            <span className="email-menu__copy">{copied ? '✓' : t(ui.emailCopy)}</span>
          </button>
        </div>
      )}
    </div>
  )
}
