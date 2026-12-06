import { brand } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-brand">{brand.name}</div>
      <div className="site-footer-copy">© {new Date().getFullYear()} {brand.name}</div>
    </footer>
  )
}
