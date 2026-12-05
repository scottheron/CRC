import { Link } from 'react-router-dom'
import styles from './TeamCard.module.css'

export default function TeamCard({ member, linkToBio }) {
  const photo = (
    <img className={styles.photo} src={member.photo} alt={`${member.name}, ${member.title}`} width="100" height="150" loading="lazy" />
  )
  return (
    <figure className={styles.card} data-testid="team-card">
      {linkToBio && member.bioPath ? <Link to={member.bioPath}>{photo}</Link> : photo}
      <figcaption className={styles.caption}>
        <span className={styles.name} data-testid="team-name">{member.name}</span>
        <span data-testid="team-role">{member.title}</span>
      </figcaption>
    </figure>
  )
}
