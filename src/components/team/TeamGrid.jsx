import { team } from '../../data/team'
import TeamCard from './TeamCard'
import styles from './TeamGrid.module.css'

/** Equal-size photo cards for the whole team. Column count follows the available width. */
export default function TeamGrid({ linkToBios = false, members = team }) {
  return (
    <ul className={styles.grid} data-testid="team-grid">
      {members.map((member) => (
        <li key={member.name}>
          <TeamCard member={member} linkToBio={linkToBios} />
        </li>
      ))}
    </ul>
  )
}
