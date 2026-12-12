import { useNavigate } from 'react-router-dom'
import styles from './RichText.module.css'
import CertBadges from './CertBadges'
import { extractCertBadges } from './certBadges'
import { stripBase } from '../../lib/url'

// href is already base-prefixed (see withBaseHtml); strip the base to get the router path.
const isInternal = (href) => {
  if (!href || !href.startsWith('/') || href.startsWith('//')) return false
  return !stripBase(href).startsWith('/images/')
}

/**
 * Renders HTML produced from the markdown files in src/content. Clicks on
 * internal links are handed to the router so they don't reload the page.
 * Certification badge grids are lifted into the CertBadges component so
 * they can show an expanding preview popover.
 */
export default function RichText({ html, className = '' }) {
  const navigate = useNavigate()
  const { html: rest, badges } = extractCertBadges(html)

  const onClick = (event) => {
    const link = event.target.closest('a')
    if (!link || event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target) return
    const href = link.getAttribute('href')
    if (isInternal(href)) {
      event.preventDefault()
      navigate(stripBase(href))
    }
  }

  if (!badges) {
    return (
      <div className={`${styles.prose} ${className}`} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
    )
  }

  return (
    <div className={`${styles.prose} ${className}`} onClick={onClick}>
      <div dangerouslySetInnerHTML={{ __html: rest }} />
      <CertBadges badges={badges} />
    </div>
  )
}
