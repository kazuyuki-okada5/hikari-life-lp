import { useState } from 'react'
import { contact } from '../data/content.js'

function encode(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&')
}

export default function Contact() {
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const data = Object.fromEntries(new FormData(form).entries())

    setStatus('sending')
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode(data),
    })
      .then(() => setStatus('sent'))
      .catch(() => setStatus('error'))
  }

  if (status === 'sent') {
    return (
      <section id="contact" className="section section-white section-contact">
        <div className="section-inner section-inner-form section-head-center">
          <div className="eyebrow">CONTACT</div>
          <h2 className="h2">お問い合わせ</h2>
          <p className="lead">送信しました。担当者よりご連絡いたしますので、少々お待ちください。</p>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="section section-white section-contact">
      <div className="section-inner section-inner-form section-head-center">
        <div className="eyebrow">CONTACT</div>
        <h2 className="h2">お問い合わせ</h2>
        <p className="lead">{contact.text}</p>
      </div>

      <form
        className="contact-form"
        name="contact"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form-name" value="contact" />
        <p hidden>
          <label>
            Don&apos;t fill this out: <input name="bot-field" />
          </label>
        </p>

        <div className="form-field">
          <label htmlFor="name">お名前（必須）</label>
          <p className="form-field-note">※医療・介護関係者の方は、事業所名もご記入いただけますと幸いです。</p>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="email">メールアドレス（必須）</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="form-field">
          <label htmlFor="phone">電話番号（任意）</label>
          <input type="tel" id="phone" name="phone" />
        </div>
        <div className="form-field">
          <label htmlFor="inquiry-type">お問い合わせ種別</label>
          <select id="inquiry-type" name="inquiry-type" defaultValue="ご利用相談">
            <option>ご利用相談</option>
            <option>新規紹介・連携について（医療・介護関係者さま）</option>
            <option>その他のお問い合わせ</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="message">メッセージ（必須）</label>
          <textarea id="message" name="message" rows={5} required />
        </div>
        <button type="submit" className="btn btn-full" disabled={status === 'sending'}>
          {status === 'sending' ? '送信中…' : '送信する'}
        </button>
        {status === 'error' && (
          <div className="contact-note">送信に失敗しました。お手数ですが電話にてご連絡ください。</div>
        )}
      </form>

      <div className="contact-note">
        <p>※通常、2営業日以内にご返信いたします。お急ぎの場合は、お電話にてご連絡ください。</p>
        <p>お預かりした個人情報は、お問い合わせの回答・ご連絡以外の目的には使用いたしません。</p>
      </div>
    </section>
  )
}
