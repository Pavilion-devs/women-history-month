import { formatNumber } from '../lib/audius'

export default function Hero({ playlist, trackCount }) {
  const artwork = playlist?.artwork?.['1000x1000'] || playlist?.artwork?.['480x480']

  return (
    <section className="hero" id="hero">
      {artwork && (
        <div className="hero-bg" style={{ backgroundImage: `url(${artwork})` }}></div>
      )}
      <div className="hero-overlay"></div>

      {/* <h1 className="hero-title">
        <span className="hero-line"><span>Leading</span></span>
        <span className="hero-line"><span>The <span className="serif-italic">Change</span></span></span>
        <span className="hero-line"><span>Through Sound</span></span>
      </h1> */}

      {playlist && (
        <div className="hero-stats">
          <span className="hero-stat">{trackCount || 0} Artists</span>
          <span className="hero-stat-dot"></span>
          <span className="hero-stat">{formatNumber(playlist.totalPlays)} Plays</span>
          <span className="hero-stat-dot"></span>
          <span className="hero-stat">Powered by Audius</span>
        </div>
      )}

      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span>Scroll to listen</span>
      </div>
    </section>
  )
}
