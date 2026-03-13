export default function Movement({ playlist, tracks = [] }) {
  const featuredTrack = tracks.find(t => t.artist?.name === 'mija')
    || tracks.find(t => t.playCount > 20000)
    || tracks[Math.floor(tracks.length / 2)]

  const artwork = featuredTrack?.artwork?.['1000x1000']
    || featuredTrack?.artwork?.['480x480']

  return (
    <section className="about" id="movement">
      <div className="about-sticky">
        <span className="section-label">The Movement</span>
        <p className="big-text">
          Women are <span className="serif-italic">reshaping</span> the
          <br />
          future of music
        </p>
      </div>
      <div>
        <p className="about-desc about-desc-dark reveal-text">
          The 2026 Women's History Month theme is "Leading the Change: Women
          Shaping a Sustainable Future" — recognizing the women who are designing
          blueprints for sustainable transformation across every industry,
          including music.
        </p>
        <p className="about-desc about-desc-dark reveal-text">
          Yet the numbers tell a different story.{' '}
          <span className="genre">Only 13.4% of songwriters</span> on popular
          songs are women.{' '}
          <span className="genre">Just 2.8% of producers</span> across popular
          music are women. Female artists receive{' '}
          <span className="genre">30% less streaming revenue</span> on average.
        </p>
        <p className="about-desc about-desc-dark reveal-text">
          {playlist?.description ||
            'This playlist celebrates the women artists pushing the boundaries of sound and culture. Through decentralized music on Audius, these creators own their art and rewrite the rules of the industry — one track at a time.'}
        </p>
        {artwork && (
          <div
            className="reveal-image-wrapper"
            style={{
              marginTop: '4rem',
              height: '550px',
              background: '#ccc',
              overflow: 'hidden',
            }}
          >
            <img
              src={artwork}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
              alt={featuredTrack?.title || "Women in Music"}
            />
          </div>
        )}
      </div>
    </section>
  )
}
