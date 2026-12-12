import { services } from '../../data/pages'
import RichText from '../content/RichText'
import styles from './ServicesGrid.module.css'

const ICONS = {
  '01-network-installations': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="6" rx="1.5" />
      <rect x="2" y="15" width="20" height="6" rx="1.5" />
      <path d="M6 6h.01M6 18h.01M12 9v6" />
    </svg>
  ),
  '02-computer-and-network-repair': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  '03-remote-support': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  ),
  '04-dental': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c-2.5 0-4.5-.8-6 .4C4.2 4.8 4 7.5 4.8 10.5c.8 3 1.4 8.5 3.2 8.5 1.3 0 1.8-3.8 4-3.8s2.7 3.8 4 3.8c1.8 0 2.4-5.5 3.2-8.5.8-3 .6-5.7-1.2-7.1-1.5-1.2-3.5-.4-6-.4z" />
    </svg>
  ),
  '05-maintenance-plans': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  '06-legal': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </svg>
  ),
}

/** Products & Services: top-aligned cards, one per service. */
export default function ServicesGrid() {
  return (
    <div className={styles.grid} data-testid="services-table">
      {services.map((service) => (
        <section key={service.id} className={styles.service}>
          <h2 className={styles.title} data-testid="service-heading">
            <span className={styles.icon} aria-hidden="true">{ICONS[service.id]}</span>
            <span>{service.title}</span>
          </h2>
          <RichText html={service.html} />
        </section>
      ))}
    </div>
  )
}
