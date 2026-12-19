// サービス内容カード用のアイコン（手描きの線画SVG）。
// 本番ではICOOON MONOなど無料アイコンサイトのものに差し替えてもOK。
export const SERVICE_ICONS = {
  vitals: (
    <path d="M3 12h4l2 5 4-10 2 5h6" />
  ),
  injection: (
    <>
      <path d="m18 2 4 4" />
      <path d="m17 7 3-3" />
      <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
      <path d="m9 11 4 4" />
      <path d="m5 19-3 3" />
      <path d="m14 4 6 6" />
    </>
  ),
  medication: (
    <>
      <rect x="4" y="9" width="16" height="7" rx="3.5" />
      <path d="M12 9v7" />
    </>
  ),
  terminal: (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 10v9h12v-9" />
      <path d="M10 19v-4a2 2 0 0 1 4 0v4" />
    </>
  ),
}

export function ServiceIcon({ name, size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {SERVICE_ICONS[name]}
    </svg>
  )
}
