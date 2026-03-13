import { formatDuration, formatNumber } from '../lib/audius'

export default function PlaylistPlayer({
  tracks = [],
  currentTrack,
  currentIndex,
  isPlaying,
  onTogglePlay,
}) {
  if (tracks.length === 0) return null

  const displayTrack = currentTrack || tracks[0]
  const displayArtwork = displayTrack?.artwork?.['1000x1000'] || displayTrack?.artwork?.['480x480']

  return (
    <section className="playlist-section" id="playlist">
      <div className="playlist-header">
        <span className="section-label">The Playlist</span>
        <h2>
          PRESS <span className="serif-italic">Play</span>
        </h2>
      </div>

      <div className="playlist-container">
        <div className="playlist-artwork-side">
          <div className="playlist-artwork-wrapper">
            {displayArtwork && (
              <img
                src={displayArtwork}
                alt={displayTrack?.title || 'Now Playing'}
                className="playlist-artwork"
              />
            )}
            <div className="playlist-artwork-overlay">
              <div className="now-playing-info">
                {currentTrack && (
                  <>
                    <span className="now-playing-label">Now Playing</span>
                    <span className="now-playing-title">{currentTrack.title}</span>
                    <span className="now-playing-artist">{currentTrack.artist?.name}</span>
                  </>
                )}
                {!currentTrack && (
                  <span className="now-playing-label">Select a track to play</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="playlist-tracks-side">
          <div className="tracks-list">
            {tracks.map((track, index) => {
              const isActive = currentIndex === index
              const trackArt = track.artwork?.['150x150']
              return (
                <div
                  key={track.id}
                  className={`track-item ${isActive ? 'track-active' : ''}`}
                  onClick={() => onTogglePlay(index)}
                >
                  <div className="track-number">
                    {isActive && isPlaying ? (
                      <div className="track-eq">
                        <span></span><span></span><span></span>
                      </div>
                    ) : (
                      <span>{String(index + 1).padStart(2, '0')}</span>
                    )}
                  </div>

                  {trackArt && (
                    <img src={trackArt} alt={track.title} className="track-thumb" />
                  )}

                  <div className="track-details">
                    <span className="track-title">{track.title}</span>
                    <span className="track-artist">{track.artist?.name}</span>
                  </div>

                  <div className="track-meta">
                    {track.mood && (
                      <span className={`mood-pill mood-${track.mood?.toLowerCase()}`}>
                        {track.mood}
                      </span>
                    )}
                    <span className="track-plays">{formatNumber(track.playCount)}</span>
                    <span className="track-duration">{formatDuration(track.duration)}</span>
                  </div>

                  <div className="track-play-btn">
                    {isActive && isPlaying ? (
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <rect x="6" y="4" width="4" height="16" fill="currentColor"/>
                        <rect x="14" y="4" width="4" height="16" fill="currentColor"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <path d="M8 5v14l11-7z" fill="currentColor"/>
                      </svg>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
