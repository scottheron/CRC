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
            Email: <a href={`mailto:${email}`}>{email}</a>
          </li>
          {phones.map((phone) => (
            <li key={phone.label}>
              {phone.label}: <a className={styles.tel} href={telHref(mainNumber)}>{mainNumber}</a> Opt {phone.option}
            </li>
          ))}
          <li>Fax: {fax}</li>
          <li>
            Address:{' '}
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">
              {formatAddress(address)}
            </a>
          </li>
        </ul>
        <p className={styles.remote} data-testid="remote-access">
          <span className={styles.remoteLabel}>Remote Access:</span>
          <br />
          <a href={remoteAccessUrl} target="_blank" rel="noopener noreferrer">
            Click HERE
          </a>
        </p>
      </div>
      <MapEmbed />
    </div>
  )
}
