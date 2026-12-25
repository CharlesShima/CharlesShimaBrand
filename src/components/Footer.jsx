import { Link } from 'react-router-dom'
import { useContent, whatsappLink } from '../lib/content'
import { NAV } from './nav'

export default function Footer() {
  const { settings } = useContent()
  const wa = whatsappLink(settings)
  const iconStyle = { display: 'inline-flex', alignItems: 'center', gap: 8 }
  const birdStyle = { width: 44, height: 44, objectFit: 'contain', display: 'block' }
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div>
          <img className="site-footer__logo" src={settings.logoLightUrl} alt={settings.siteName} width="240" />
          <p className="site-footer__muted">Championing the Travelpreneur Economy.</p>
          {settings.location && <p className="site-footer__muted">{settings.location}</p>}
        </div>
        <nav aria-label="Footer">
          {NAV.map((n) => (<Link key={n.to} to={n.to}>{n.label}</Link>))}
        </nav>
        <div className="site-footer__contact">
          <a href="mailto:hello@shimacharles.ca">hello@shimacharles.ca</a>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          <div className="site-footer__social" style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center', marginTop: 16 }}>
            <a style={iconStyle} href={settings.linkedin || 'https://www.linkedin.com/in/charlesshima'} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span aria-hidden="true">in</span> LinkedIn</a>
            <a style={iconStyle} href="https://www.instagram.com/shima_charles" target="_blank" rel="noopener noreferrer" aria-label="Instagram @shima_charles"><span aria-hidden="true">◎</span> Instagram @shima_charles</a>
            <a style={iconStyle} href="https://www.youtube.com/@Charles_Shima" target="_blank" rel="noopener noreferrer" aria-label="YouTube @Charles_Shima"><span aria-hidden="true">▶</span> YouTube @Charles_Shima</a>
            <a style={iconStyle} href="https://tourifique.com/traveler" target="_blank" rel="noopener noreferrer" aria-label="Tourifique"><img style={birdStyle} src="/images/Mascot.svg" alt="Tourifique full bird mascot" /> Tourifique</a>
          </div>
        </div>
      </div>
      <div className="wrap site-footer__base"><span>© {new Date().getFullYear()} {settings.siteName}</span></div>
    </footer>
  )
}
