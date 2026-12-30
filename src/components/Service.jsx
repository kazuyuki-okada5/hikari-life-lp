import { service } from '../data/content.js'
import StatusTag from './StatusTag.jsx'
import { ServiceIcon } from './icons.jsx'

export default function Service() {
  return (
    <section id="service" className="section section-white">
      <div className="section-inner">
        <div className="section-head section-head-center">
          <div className="eyebrow">SERVICE</div>
          <h2 className="h2">サービス内容</h2>
          <p className="lead lead-narrow">{service.intro.text}</p>
        </div>

        <div className="service-grid">
          {service.items.map((item) => (
            <div className="service-card" key={item.tag}>
              <ServiceIcon name={item.icon} />
              <StatusTag tag={item.tag} status={item.status} />
              <div className="service-card-title">{item.title}</div>
              <div className="service-card-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
