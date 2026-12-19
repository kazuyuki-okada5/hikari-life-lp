import { greeting, brand } from '../data/content.js'
import StatusTag from './StatusTag.jsx'
import PhotoPlaceholder from './PhotoPlaceholder.jsx'

export default function Greeting() {
  return (
    <section id="greeting" className="section section-white">
      <div className="section-inner section-inner-narrow section-head-center">
        <div className="eyebrow">GREETING</div>
        <h2 className="h2">代表あいさつ</h2>
        <p className="tagline">{greeting.subheading}</p>
        <StatusTag tag={greeting.tag} status={greeting.status} />
      </div>

      <div className="section-inner two-col two-col-start">
        <div className="two-col-photo two-col-photo-fixed">
          <PhotoPlaceholder note={greeting.photo4.note} size={greeting.photo4.size} className="photo-placeholder-round" />
        </div>
        <div className="two-col-text">
          {greeting.paragraphs.map((block, i) => (
            <p className="lead" key={i}>
              {block.map((line, j) => (
                <span key={j}>
                  {line}
                  {j < block.length - 1 && <br />}
                </span>
              ))}
            </p>
          ))}
          <div className="signature">
            {brand.name}
            <br />
            {greeting.signatureName}
          </div>
        </div>
      </div>
    </section>
  )
}
