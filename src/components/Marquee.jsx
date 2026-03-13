export default function Marquee({ genres = [], moods = [] }) {
  const items = [...genres, ...moods].filter(Boolean)
  if (items.length === 0) return null

  const repeated = [...items, ...items, ...items, ...items]

  return (
    <section className="marquee-section">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i}>
            {item}
            {i < repeated.length - 1 && ' • '}
          </span>
        ))}
      </div>
    </section>
  )
}
