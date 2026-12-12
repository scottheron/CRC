import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { slides, SLIDE_INTERVAL_MS } from '../../data/slides'
import { withBase } from '../../lib/url'
import styles from './Slider.module.css'

const Parts = ({ parts }) =>
  parts.map(([text, emphasized], i) => (emphasized ? <span key={i}>{text}</span> : text))

/** Home page featured slider: auto-advancing, pauses on hover, with pager dots. */
export default function Slider() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <section className={styles.featured} aria-roledescription="carousel" aria-label="Featured" data-testid="home-slider">
      <div className="container">
        <ul className={styles.slides} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {slides.map((slide, i) => (
            <li
              key={slide.to}
              className={`${styles.slide} ${slide.imageRight ? styles.imageRight : ''} ${i === active ? styles.active : ''}`}
              aria-hidden={i !== active}
            >
              <Link to={slide.to} className={styles.image} tabIndex={i === active ? 0 : -1}>
                <img
                  src={withBase(slide.image)}
                  alt={slide.alt}
                  width="441"
                  height="269"
                  {...(i === active ? { 'data-testid': 'slide-image' } : {})}
                />
                <span className={styles.overlay} />
              </Link>
              <div className={styles.description} {...(i === active ? { 'data-testid': 'slide-caption' } : {})}>
                <p className={styles.eyebrow}>CRC Technologies</p>
                <h2 className={styles.title}>
                  <Link to={slide.to} tabIndex={i === active ? 0 : -1}>
                    <Parts parts={slide.title} />
                  </Link>
                </h2>
                <p className={styles.caption}>
                  <Parts parts={slide.caption} />
                </p>
                <Link to={slide.to} className={styles.cta} tabIndex={i === active ? 0 : -1}>
                  Learn more
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.controllers} data-testid="slider-pager">
          {slides.map((slide, i) => (
            <button
              key={slide.to}
              type="button"
              className={i === active ? styles.dotActive : styles.dot}
              aria-label={`Show slide ${i + 1}: ${slide.alt}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
