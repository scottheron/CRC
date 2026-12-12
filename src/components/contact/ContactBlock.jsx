import { contact, formatAddress, telHref } from '../../data/contact'
import MapEmbed from './MapEmbed'
import styles from './ContactBlock.module.css'

/** Email, phone lines, fax, address, remote access link and map. Used on the home Contact tab and the Contact Us page. */
export default function ContactBlock() {
  const { email, mainNumber, phones, fax, address, mapUrl, remoteAccessUrl } = contact
  return (
    <div className={styles.block} data-testid="contact-block">
      <div className={styles.row}>
        <ul className={styles.details} data-testid="contact-details">
          <li>
            <span className={styles.label}>Email:</span> <a href={`mailto:${email}`}>{email}</a>
          </li>
          {phones.map((phone) => (
            <li key={phone.label}>
              <span className={styles.label}>{phone.label}:</span>{' '}
              <span>
                <a className={styles.tel} href={telHref(mainNumber)}>{mainNumber}</a> <span className={styles.opt}>Opt {phone.option}</span>
              </span>
            </li>
          ))}
          <li>
            <span className={styles.label}>Fax:</span> <span>{fax}</span>
          </li>
          <li>
            <span className={styles.label}>Address:</span>{' '}
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">
              {formatAddress(address)}
            </a>
          </li>
        </ul>
        <p className={styles.remote} data-testid="remote-access">
          <span className={styles.remoteLabel}>Remote Access:</span>
          <span className={styles.remoteText}>Let a CRC technician securely connect to your computer.</span>
          <a className={styles.remoteButton} href={remoteAccessUrl} target="_blank" rel="noopener noreferrer">
            Connect now
          </a>
        </p>
      </div>
      <MapEmbed />
    </div>
  )
}
