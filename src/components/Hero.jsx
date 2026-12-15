import { hero } from '../data/content.js'
import StatusTag from './StatusTag.jsx'

const headingBreakPoint = hero.heading.text.indexOf('訪問')
const headingLine1 = hero.heading.text.slice(0, headingBreakPoint)
const headingLine2 = '　　' + hero.heading.text.slice(headingBreakPoint)

export default function Hero({ onNavigate }) {
  return (
    <section id="about" className="hero">
      <div className="hero-bg-gradient" />
      <div className="hero-bg-fade" />

      <div className="hero-inner">
        <div className="hero-photo-chip">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8FBF6B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 8h3l2-2h6l2 2h3v11H4z" />
            <circle cx="12" cy="13" r="3.4" />
          </svg>
          <div>
            <div className="hero-photo-chip-title">{hero.photo1.note}</div>
            <div className="hero-photo-chip-size">{hero.photo1.size}</div>
          </div>
        </div>

        <div className="hero-content">
          <div className="opening-badge">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
              <path d="M3.5 9.5h17M8 3v4M16 3v4" />
            </svg>
            {hero.openingNotice}
          </div>
          <div className="eyebrow">{hero.eyebrow}</div>
          <StatusTag tag={hero.heading.tag} status={hero.heading.status} />
          <h1 className="hero-heading">
            {headingLine1}
            <br />
            {headingLine2}
          </h1>
          <StatusTag tag={hero.lead.tag} status={hero.lead.status} />
          <p className="lead">
            {hero.lead.paragraphs.map((p, i) => (
              <span key={i}>
                {p}
                {i < hero.lead.paragraphs.length - 1 && (
                  <>
                    <br />
                    <br />
                  </>
                )}
              </span>
            ))}
          </p>
          <div className="hero-ctas">
            <a
              className="btn"
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('contact')
              }}
            >
              お問い合わせはこちら
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              className="btn-outline"
              href="#service"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('service')
              }}
            >
              サービスを見る
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
