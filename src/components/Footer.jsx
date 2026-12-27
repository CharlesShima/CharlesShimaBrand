import { Link } from 'react-router-dom'
import { useContent, whatsappLink } from '../lib/content'
import { NAV } from './nav'

const ICONS = {
  linkedin: (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>),
  instagram: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg>),
  youtube: (<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" fill="currentColor" /><path d="M10 9.4v5.2l4.6-2.6z" fill="#e62117" /></svg>),
  rednote: (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.2C10.5 5 8.5 4.4 6 4.4v13.2c2.5 0 4.5.6 6 1.8 1.5-1.2 3.5-1.8 6-1.8V4.4c-2.5 0-4.5.6-6 1.8z" fill="currentColor" /><path d="M12 6.2v13.2" stroke="#ff2442" strokeWidth="1.6" /></svg>),
}

function SocialPill({ href, label, handle, icon }) {
  return (
    <a className={`footer-social footer-social--${icon}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={handle ? `${label} ${handle}` : label}>
      <span className="footer-social__icon" aria-hidden="true">{ICONS[icon]}</span>
      <span className="footer-social__text"><strong>{label}</strong>{handle && <small>{handle}</small>}</span>
    </a>
  )
}

export default function Footer() {
  const { settings } = useContent()
  const wa = whatsappLink(settings)
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div>
          <img className="site-footer__logo" src={settings.logoLightUrl} alt={settings.siteName} width="240" />
          <p className="site-footer__muted">Championing the Travelpreneur Economy.</p>
        </div>
        <nav aria-label="Footer">{NAV.map((n) => (<Link key={n.to} to={n.to}>{n.label}</Link>))}<Link to="/work-with-me">Work with me</Link><Link to="/blog">Writing</Link><Link to="/privacy">Privacy</Link></nav>
        <div className="site-footer__contact">
          <a href="mailto:hello@shimacharles.ca">hello@shimacharles.ca</a>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          <div className="footer-socials">
            <SocialPill icon="linkedin" label="LinkedIn" handle="Charles Shima" href={settings.linkedin || 'https://www.linkedin.com/in/charlesshima'} />
            <SocialPill icon="instagram" label="Instagram" handle="@shima_charles" href="https://www.instagram.com/shima_charles" />
            <SocialPill icon="youtube" label="YouTube" handle="@Charles_Shima" href="https://www.youtube.com/@Charles_Shima" />
            <SocialPill icon="rednote" label="RedNote" handle="小红书" href="https://www.rednote.com/user/profile/678aa19a000000000d009ac9" />
            <a className="footer-social footer-social--tourifique" href="https://tourifique.com/traveler" target="_blank" rel="noopener noreferrer" aria-label="Tourifique">
              <span className="footer-social__icon"><img src="/images/Mascot.svg" alt="Tourifique full bird mascot" /></span>
              <span className="footer-social__text"><strong>Tourifique</strong><small>tourifique.com/traveler</small></span>
            </a>
          </div>
        </div>
      </div>
      <div className="wrap site-footer__base"><span>© {new Date().getFullYear()} {settings.siteName}</span></div>
    </footer>
  )
}
