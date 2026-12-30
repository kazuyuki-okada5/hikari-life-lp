import { access } from '../data/content.js'

const mapQuery = access.address.replace(/^〒[\d-]+\s*/, '')

export default function Access() {
  return (
    <section id="access" className="section">
      <div className="section-inner two-col two-col-stretch">
        <div className="two-col-text">
          <div className="eyebrow">ACCESS</div>
          <h2 className="h2">アクセス</h2>

          <div className="access-list">
            <div className="access-row access-row-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s7-6.6 7-11.5A7 7 0 0 0 5 9.5C5 14.4 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.4" />
              </svg>
              <div className="lead">{access.address}</div>
            </div>

            <a className="access-tel" href={access.telHref}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </svg>
              <div className="access-tel-text">TEL：{access.tel}</div>
            </a>

            <div className="access-row access-row-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
                <path d="M7.5 8.5h9M7.5 12h9M7.5 15.5h5" />
              </svg>
              <div className="lead">FAX：{access.fax}</div>
            </div>

            <div className="access-row">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="access-row-icon-nudge">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7v5l3.5 2" />
              </svg>
              <div>
                <div className="lead">
                  {access.hours.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < access.hours.length - 1 && <br />}
                    </span>
                  ))}
                </div>
                <div className="lead access-note">{access.hoursNote}</div>
              </div>
            </div>

            <div className="access-row">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="access-row-icon-nudge">
                <path d="M9 3 3.5 5v15L9 18l6 2 5.5-2V3L15 5 9 3z" />
                <path d="M9 3v15M15 5v15" />
              </svg>
              <div>
                <div className="lead">{access.area}</div>
                <div className="lead access-note">
                  {access.areaNote.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < access.areaNote.length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <img src={access.photo5.src} alt={access.photo5.alt} className="photo photo-4x3" style={{ marginTop: '8px' }} />
        </div>

        <div className="two-col-photo">
          <iframe
            className="access-map"
            title="ヒカリライフ訪問看護ステーション 地図"
            src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=18&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
