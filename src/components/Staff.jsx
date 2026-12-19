import { staff } from '../data/content.js'
import PhotoPlaceholder from './PhotoPlaceholder.jsx'

export default function Staff() {
  return (
    <section id="staff" className="section section-white">
      <div className="section-inner section-inner-narrow section-head-center">
        <div className="eyebrow">{staff.eyebrow}</div>
        <h2 className="h2">スタッフ紹介</h2>
        <p className="tagline">{staff.intro}</p>
      </div>

      {staff.members.map((member, i) => (
        <div className="section-inner two-col two-col-start" key={i} style={{ marginTop: '64px' }}>
          <div className="two-col-photo two-col-photo-fixed">
            <PhotoPlaceholder note={member.photo.note} size={member.photo.size} className="photo-placeholder-round" />
          </div>
          <div className="two-col-text">
            {member.paragraphs.map((text, j) => (
              <p className="lead" key={j}>{text}</p>
            ))}
            <div className="signature">{member.role}</div>
          </div>
        </div>
      ))}
    </section>
  )
}
