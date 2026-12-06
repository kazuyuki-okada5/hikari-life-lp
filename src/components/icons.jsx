// サービス内容カード用のアイコン（手描きの線画SVG）。
// 本番ではICOOON MONOなど無料アイコンサイトのものに差し替えてもOK。
export const SERVICE_ICONS = {
  vitals: (
    <path d="M3 12h4l2 5 4-10 2 5h6" />
  ),
  rehab: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v5l-4 7M12 12l4 7M8 11l4 1 4-1" />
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
