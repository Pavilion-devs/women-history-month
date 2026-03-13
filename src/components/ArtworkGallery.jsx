import { forwardRef } from 'react'

const ArtworkGallery = forwardRef(function ArtworkGallery({ tracks = [], onPlay, onScrollGallery }, ref) {
  if (tracks.length === 0) return null

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-header">
        <span className="section-label">The Art</span>
        <h2>Cover <span className="serif-italic">Stories</span></h2>
      </div>
      <div className="gallery-scroll-wrapper">
        <button
          type="button"
          className="gallery-scroll-btn left hidden"
          onClick={() => onScrollGallery?.('left')}
          aria-label="Scroll gallery left"
        >
          &lt;
        </button>
        <div ref={ref} className="gallery-scroll-container">
          <div className="gallery-track">
            {tracks.map((track, index) => {
              const art = track.artwork?.['480x480'] || track.artwork?.['150x150']
              if (!art) return null
              return (
                <div
                  key={track.id}
                  className="gallery-item"
                  onClick={() => onPlay?.(index)}
                >
                  <img src={art} alt={track.title} />
                  <div className="gallery-item-overlay">
                    <span className="gallery-item-title">{track.title}</span>
                    <span className="gallery-item-artist">{track.artist?.name}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <button
          type="button"
          className="gallery-scroll-btn right"
          onClick={() => onScrollGallery?.('right')}
          aria-label="Scroll gallery right"
        >
          &gt;
        </button>
      </div>
      <div className="gallery-scroll-hint" aria-hidden="true" />
    </section>
  )
})

export default ArtworkGallery
