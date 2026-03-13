import { formatNumber, getAudiusProfileUrl } from '../lib/audius'

export default function ArtistSpotlight({ artists = [], tracks = [], onPlayArtist }) {
  if (artists.length === 0) return null

  const getArtistGenres = (artistId) => {
    const artistTracks = tracks.filter(t => t.artist?.id === artistId)
    return [...new Set(artistTracks.map(t => t.genre).filter(Boolean))]
  }

  return (
    <section className="work" id="artists">
      <div className="work-header">
        <span className="section-label">The Artists</span>
        <h2>Women <span className="serif-italic">leading</span> the sound</h2>
      </div>
      <div className="horizontal-container">
        <div className="horizontal-wrapper artist-grid">
          {artists.map((artist) => {
            const genres = getArtistGenres(artist.id)
            const profilePic = artist.profilePicture?.['480x480'] || artist.profilePicture?.['150x150']

            return (
              <div key={artist.id} className="project-card artist-card" onClick={() => onPlayArtist?.(artist.id)}>
                <div className="thumbnail-wrapper artist-img-wrapper">
                  {profilePic ? (
                    <img src={profilePic} alt={artist.name} />
                  ) : (
                    <div className="artist-placeholder">
                      <span>{artist.name?.[0]}</span>
                    </div>
                  )}
                </div>
                <div className="artist-info">
                  <div className="artist-name-row">
                    <span className="artist-name">{artist.name}</span>
                    {artist.isVerified && (
                      <svg className="verified-badge" viewBox="0 0 24 24" width="16" height="16">
                        <path fill="#D94CB8" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                    )}
                  </div>
                  {artist.bio && (
                    <p className="artist-bio">{artist.bio.slice(0, 100)}{artist.bio.length > 100 ? '...' : ''}</p>
                  )}
                  <div className="artist-meta">
                    <span className="artist-followers">{formatNumber(artist.followerCount)} followers</span>
                    {genres.length > 0 && (
                      <div className="artist-genres">
                        {genres.map(g => (
                          <span key={g} className="genre-pill">{g}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <a
                    href={getAudiusProfileUrl(artist)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="artist-audius-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View on Audius →
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
