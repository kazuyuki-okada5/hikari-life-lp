import { notice } from '../data/content.js'
import StatusTag from './StatusTag.jsx'

export default function Notice() {
  return (
    <section id="notice" className="section">
      <div className="section-inner section-inner-narrow section-head-center">
        <div className="eyebrow">NOTICE</div>
        <h2 className="h2">重要事項説明</h2>
        <StatusTag tag={notice.tag} status={notice.status} />
        <p className="lead section-text-left">{notice.text}</p>
        <a className="btn-outline btn-outline-icon" href={notice.pdfHref}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
            <path d="M14 3v5h5" />
          </svg>
          {notice.pdfLabel}
        </a>
      </div>
    </section>
  )
}
