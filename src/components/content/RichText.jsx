import { useNavigate } from 'react-router-dom'
import styles from './RichText.module.css'

const isInternal = (href) => href && href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/images/')

/**
 * Renders HTML produced from the markdown files in src/content. Clicks on
 * internal links are handed to the router so they don't reload the page.
 */
export default function RichText({ html, className = '' }) {
  const navigate = useNavigate()

  const onClick = (event) => {
    const link = event.target.closest('a')
    if (!link || event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target) return
    const href = link.getAttribute('href')
    if (isInternal(href)) {
      event.preventDefault()
      navigate(href)
    }
  }

  return (
    <div className={`${styles.prose} ${className}`} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
  )
}
