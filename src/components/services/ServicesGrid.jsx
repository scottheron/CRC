import { services } from '../../data/pages'
import RichText from '../content/RichText'
import styles from './ServicesGrid.module.css'

/** Products & Services: equal-width, top-aligned columns, one per service. */
export default function ServicesGrid() {
  return (
    <div className={styles.grid} data-testid="services-table">
      {services.map((service) => (
        <section key={service.id} className={styles.service}>
          <h2 className={styles.title} data-testid="service-heading">{service.title}</h2>
          <RichText html={service.html} />
        </section>
      ))}
    </div>
  )
}
