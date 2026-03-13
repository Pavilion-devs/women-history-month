import quotesData from '../data/quotes.json'

const quotes = quotesData.items

export default function HerImpact() {
  return (
    <section className="clients-section" id="impact">
      <div className="testimonials-container" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
        <div className="testimonials-header">
          <span className="section-label">Her Impact</span>
          <h3>Words That <span className="serif-italic">Move</span></h3>
        </div>
        <div className="testimonials-grid">
          {quotes.map((q) => (
            <div key={q.id} className="testimonial-card reveal-text">
              <div className="testimonial-quote">
                <span className="quote-mark">&ldquo;</span>
                <p>{q.quote}</p>
              </div>
              <div className="testimonial-author">
                <span className="author-name">{q.author}</span>
                <span className="author-role">{q.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
