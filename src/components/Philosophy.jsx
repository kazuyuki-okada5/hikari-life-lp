import { philosophy, service } from '../data/content.js'

export default function Philosophy() {
  return (
    <section id="philosophy" className="section">
      <div className="section-inner two-col">
        <div className="two-col-text philosophy-text-width">
          <div className="eyebrow">PHILOSOPHY</div>
          <h2 className="h2">会社理念</h2>
          <p className="tagline">{philosophy.tagline}</p>
          <p className="lead">
            {philosophy.paragraphs.map((p, i) => (
              <span key={i}>
                {p}
                {i < philosophy.paragraphs.length - 1 && <br />}
              </span>
            ))}
          </p>
        </div>
        <div className="two-col-photo philosophy-photo-stack philosophy-photo-stack-small">
          <div className="photo-corner-frame philosophy-photo-main">
            <img
              src={philosophy.photo3.src}
              alt={philosophy.photo3.alt}
              className="photo-fill photo-fade-corners-main"
            />
          </div>
          <div className="photo-corner-frame philosophy-photo-inset">
            <img
              src={service.photo2.src}
              alt={service.photo2.alt}
              className="photo-fill photo-fade-corners-inset"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
