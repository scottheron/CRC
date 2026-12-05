import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import searchIcon from '../../assets/theme/search_btn.png'
import styles from './SearchBox.module.css'

/** Header search. Searches the site's pages and posts in the browser (see lib/search.js). */
export default function SearchBox() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const onSubmit = (event) => {
    event.preventDefault()
    const q = query.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <form className={styles.form} role="search" onSubmit={onSubmit} data-testid="site-search">
      <label htmlFor="site-search" className="visually-hidden">
        Search this site
      </label>
      <input
        id="site-search"
        type="search"
        className={styles.input}
        placeholder="search this site..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        data-testid="site-search-input"
      />
      <button type="submit" className={styles.button}>
        <img src={searchIcon} width="15" height="15" alt="Search" />
      </button>
    </form>
  )
}
