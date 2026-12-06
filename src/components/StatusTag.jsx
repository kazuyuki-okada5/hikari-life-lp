// 「文字N」タグ。依頼者様とのやり取りで使っていた番号を画面上に残しておき、
// 文言の状態（確定 / OK / 考え中）がひと目で分かるようにする開発用の表示。
// 本番公開前にこのタグ自体は非表示にする想定（下記Appコンポーネント参照）。
const STATUS_LABEL = {
  final: null,
  ok: 'OK',
  pending: '考え中',
}

export default function StatusTag({ tag, status }) {
  const label = STATUS_LABEL[status]
  return (
    <div className="txtag">
      {tag}
      {label ? `（${label}）` : ''}
    </div>
  )
}
