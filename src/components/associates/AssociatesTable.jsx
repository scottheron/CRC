import { associates } from '../../data/associates'
import styles from './AssociatesTable.module.css'

/** Associates and Partners: company, field, contact and phone. Rows stack into cards on phones. */
export default function AssociatesTable() {
  return (
    <table className={styles.table} data-testid="partners-table">
      <thead className="visually-hidden">
        <tr>
          <th scope="col">Company</th>
          <th scope="col">Field</th>
          <th scope="col">Contact</th>
          <th scope="col">Phone</th>
        </tr>
      </thead>
      <tbody>
        {associates.map((associate) => (
          <tr key={associate.name} data-testid="partner-row">
            <td>
              {associate.url ? (
                <a href={associate.url} target="_blank" rel="noopener noreferrer">
                  {associate.name}
                </a>
              ) : (
                associate.name
              )}
            </td>
            <td>{associate.field}</td>
            <td>{associate.contact}</td>
            <td>{associate.phone}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
