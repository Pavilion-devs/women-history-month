import { getPlaylistUrl } from '../lib/audius'

export default function Footer({ onBackToTop, onSmoothScroll }) {
  return (
    <footer id="contact">
      <div className="footer-top">
        <div className="section-label" style={{ marginBottom: '1rem' }}>Listen Now</div>
        <div className="footer-cta">
          <span>Listen on</span>
          <span className="serif-italic" style={{ color: 'var(--accent-color)', display: 'block' }}>Audius</span>
        </div>
      </div>

      <div className="footer-grid">
        <div className="footer-col">
          <h4>About</h4>
          <div style={{ fontSize: '1.1rem', lineHeight: 1.5, color: 'var(--secondary-color)' }}>
            HER FREQUENCY is a tribute to the women artists leading the change
            in music. Built for Women's History Month 2026 using the Audius
            decentralized music platform.
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <a href={getPlaylistUrl()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
              Open Playlist on Audius
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Audius</h4>
          <div className="footer-links">
            <a href="https://audius.co" target="_blank" rel="noopener noreferrer">Audius.co</a>
            <a href="https://discord.gg/audius" target="_blank" rel="noopener noreferrer">Discord</a>
            <a href="https://twitter.com/audius" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://openaudio.org" target="_blank" rel="noopener noreferrer">Open Audio</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigate</h4>
          <div className="footer-links">
            <a href="#hero" onClick={(e) => onSmoothScroll(e, '#hero')}>Home</a>
            <a href="#movement" onClick={(e) => onSmoothScroll(e, '#movement')}>The Movement</a>
            <a href="#artists" onClick={(e) => onSmoothScroll(e, '#artists')}>Artists</a>
            <a href="#playlist" onClick={(e) => onSmoothScroll(e, '#playlist')}>Listen</a>
            <a href="#impact" onClick={(e) => onSmoothScroll(e, '#impact')}>Her Impact</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>The Theme</h4>
          <p style={{ color: 'var(--secondary-color)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            "Leading the Change: Women Shaping a Sustainable Future" — Women's History Month 2026
          </p>
          <div className="audius-badge" style={{ marginTop: '1.5rem' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--accent-color)">
              <circle cx="12" cy="12" r="10" stroke="var(--accent-color)" strokeWidth="1.5" fill="none"/>
              <path d="M9 8l7 4-7 4V8z" fill="var(--accent-color)"/>
            </svg>
            <span style={{ marginLeft: '0.5rem', color: 'var(--accent-color)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Powered by Audius
            </span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div>Women's History Month 2026</div>
        <div>
          <a href="https://audius.co" target="_blank" rel="noopener noreferrer">Audius</a>
          &nbsp; / &nbsp;
          <a href="https://openaudio.org" target="_blank" rel="noopener noreferrer">Open Audio</a>
        </div>
        <button className="back-to-top" onClick={onBackToTop}>
          Back to Top ↑
        </button>
      </div>
    </footer>
  )
}
