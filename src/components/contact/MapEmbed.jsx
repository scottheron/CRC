import { contact } from '../../data/contact'
import styles from './MapEmbed.module.css'

export default function MapEmbed() {
  return (
    <iframe
      className={styles.map}
      src={contact.mapEmbedUrl}
      title={`Map of ${contact.company}`}
      loading="lazy"
      data-testid="map"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  )
}
