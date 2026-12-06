// 依頼者様へ「ここにこんな写真を」と伝えるためのプレースホルダー。
// 本番で写真が用意できたら、このコンポーネントを <img> に差し替える。
export default function PhotoPlaceholder({ note, size, className = '', style = {} }) {
  return (
    <div className={`photo-placeholder ${className}`} style={style}>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#8FBF6B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h3l2-2h6l2 2h3v11H4z" />
        <circle cx="12" cy="13" r="3.4" />
      </svg>
      <div className="photo-placeholder-note">{note}</div>
      {size && <div className="photo-placeholder-size">{size}</div>}
    </div>
  )
}
