import { contact } from '../data/content.js'
import StatusTag from './StatusTag.jsx'

export default function Contact() {
  return (
    <section id="contact" className="section section-contact">
      <div className="section-inner section-inner-form section-head-center">
        <div className="eyebrow">CONTACT</div>
        <h2 className="h2">お問い合わせ</h2>
        <StatusTag tag={contact.tag} status={contact.status} />
        <p className="lead">{contact.text}</p>
      </div>

      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-field">
          <label>お名前</label>
          <input type="text" disabled />
        </div>
        <div className="form-field">
          <label>メールアドレス</label>
          <input type="email" disabled />
        </div>
        <div className="form-field">
          <label>電話番号（任意）</label>
          <input type="tel" disabled />
        </div>
        <div className="form-field">
          <label>お問い合わせ種別</label>
          <select disabled>
            <option>ご利用相談 ／ 採用について ／ その他</option>
          </select>
        </div>
        <div className="form-field">
          <label>メッセージ</label>
          <textarea rows={5} disabled />
        </div>
        <button type="submit" className="btn btn-full" disabled>
          送信する
        </button>
      </form>
      <div className="contact-note">
        ※このフォームはイメージです。実装時はGoogleフォーム埋め込み（見た目が合わなければNetlify Forms）に置き換えます
      </div>
    </section>
  )
}
