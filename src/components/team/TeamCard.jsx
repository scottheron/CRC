import { Link } from 'react-router-dom'
import styles from './TeamCard.module.css'

export default function TeamCard({ member, linkToBio }) {
  const linked = linkToBio && member.bioPath
  const body = (
    <>
      <img className={styles.photo} src={member.photo} alt={`${member.name}, ${member.title}`} width="100" height="150" loading="lazy" />
      <figcaption className={styles.caption}>
        <span className={styles.name} data-testid="team-name">{member.name}</span>
        <span data-testid="team-role">{member.title}</span>
        {linked && <span className={styles.more}>Read bio</span>}
      </figcaption>
    </>
  )
  return (
    <figure className={`${styles.card} ${linked ? styles.linked : ''}`} data-testid="team-card">
      {linked ? (
        <Link className={styles.link} to={member.bioPath} aria-label={`Read ${member.name}'s bio`}>
          {body}
        </Link>
      ) : (
        body
      )}
    </figure>
  )
}
