import { medicalPartners } from '../data/content.js'
import StatusTag from './StatusTag.jsx'

export default function MedicalPartners() {
  return (
    <section id="medical-partners" className="section section-white">
      <div className="section-inner section-inner-narrow section-head-center">
        <div className="eyebrow">{medicalPartners.eyebrow}</div>
        <h2 className="h2">医療・介護関係者の皆さまへ</h2>
        <StatusTag tag={medicalPartners.tag} status={medicalPartners.status} />
        {medicalPartners.intro.map((text, i) => (
          <p className="lead section-text-left" key={i}>{text}</p>
        ))}

        <div className="medical-partners-facts">
          <p className="lead">{medicalPartners.insurance}</p>
          <p className="lead">{medicalPartners.careTypes}</p>
        </div>

        <p className="lead section-text-left">{medicalPartners.contactNote}</p>
      </div>
    </section>
  )
}
