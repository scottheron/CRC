import { useState } from 'react'
import { homeTabs } from '../../data/homeTabs'
import { getHomeContent } from '../../data/pages'
import ContactBlock from '../contact/ContactBlock'
import TeamGrid from '../team/TeamGrid'
import RichText from '../content/RichText'
import ReadMore from '../content/ReadMore'
import styles from './HomeTabs.module.css'

function Panel({ panel }) {
  if (panel === 'contact') return <ContactBlock />
  if (panel === 'team') return <TeamGrid />
  return <RichText html={getHomeContent(panel).html} className={styles.prose} />
}

/** The four home page tabs (Contact Us, Managed Services, Your Own IT Department, Mission). */
export default function HomeTabs() {
  const [activeId, setActiveId] = useState(homeTabs[0].id)

  return (
    <section className={styles.mainArea}>
      <div className={`container ${styles.services}`}>
        <div className={styles.tabs} role="tablist" aria-label="About CRC" data-testid="home-tabs">
          {homeTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={tab.id === activeId}
              aria-controls={`panel-${tab.id}`}
              className={tab.id === activeId ? `${styles.tab} ${styles.activeTab}` : styles.tab}
              data-testid={tab.id === 'your-it-department' ? 'home-tab-team' : 'home-tab'}
              onClick={() => setActiveId(tab.id)}
            >
              <strong>{tab.label}</strong>
              <span>{tab.sublabel}</span>
            </button>
          ))}
        </div>

        {homeTabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            hidden={tab.id !== activeId}
            className={styles.panel}
          >
            <h3 className={styles.panelTitle}>{tab.title}</h3>
            <Panel panel={tab.panel} />
            <ReadMore to={tab.readMore} testId={tab.panel === 'contact' ? 'contact-cta' : undefined} />
          </div>
        ))}
      </div>
    </section>
  )
}
