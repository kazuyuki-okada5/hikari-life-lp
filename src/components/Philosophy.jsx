import { philosophy } from '../data/content.js'
import StatusTag from './StatusTag.jsx'
import PhotoPlaceholder from './PhotoPlaceholder.jsx'

export default function Philosophy() {
  return (
    <section id="philosophy" className="section">
      <div className="section-inner two-col">
        <div className="two-col-photo">
          <PhotoPlaceholder note={philosophy.photo3.note} size={philosophy.photo3.size} className="photo-placeholder-4x3" />
        </div>
        <div className="two-col-text">
          <div className="eyebrow">PHILOSOPHY</div>
          <h2 className="h2">会社理念</h2>
          <StatusTag tag={philosophy.tag} status={philosophy.status} />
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
      </div>
    </section>
  )
}
