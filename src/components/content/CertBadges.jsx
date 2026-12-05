import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import styles from './CertBadges.module.css'

import { isRealMouseHover, notePointer, placePopover } from './certBadges'

export default function CertBadges({ badges }) {
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState(null)
  const tileRefs = useRef([])
  const popoverRef = useRef(null)
  const closeTimer = useRef(null)
  const pointerType = useRef('mouse')
  const suppressHoverUntil = useRef(0)

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [])

  const close = useCallback(() => {
    cancelClose()
    setOpenIndex(null)
  }, [cancelClose])

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimer.current = setTimeout(() => setOpenIndex(null), 120)
  }, [cancelClose])

  const openAt = useCallback(
    (index) => {
      cancelClose()
      setOpenIndex(index)
    },
    [cancelClose],
  )

  useLayoutEffect(() => {
    if (openIndex == null) return
    const tile = tileRefs.current[openIndex]
    const pop = popoverRef.current
    if (!tile || !pop) return
    placePopover(tile, pop)
    const img = pop.querySelector('img')
    const reposition = () => {
      if (popoverRef.current && tileRefs.current[openIndex]) {
        placePopover(tileRefs.current[openIndex], popoverRef.current)
      }
    }
    if (img && !img.complete) img.addEventListener('load', reposition)
    window.addEventListener('resize', reposition)
    window.addEventListener('scroll', reposition, true)
    return () => {
      if (img) img.removeEventListener('load', reposition)
      window.removeEventListener('resize', reposition)
      window.removeEventListener('scroll', reposition, true)
    }
  }, [openIndex, badges])

  useEffect(() => {
    const markKeyboard = () => {
      pointerType.current = 'keyboard'
    }
    document.addEventListener('keydown', markKeyboard, true)
    return () => document.removeEventListener('keydown', markKeyboard, true)
  }, [])

  useEffect(() => {
    if (openIndex == null) return
    const onKey = (event) => {
      pointerType.current = 'keyboard'
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      }
    }
    const onPointerDown = (event) => {
      notePointer(event, pointerType, suppressHoverUntil)
      const tile = tileRefs.current[openIndex]
      const pop = popoverRef.current
      if (tile && tile.contains(event.target)) return
      if (pop && pop.contains(event.target)) return
      close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown, true)
    }
  }, [openIndex, close])

  useEffect(() => () => cancelClose(), [cancelClose])

  if (!badges?.length) return null

  const openBadge = openIndex != null ? badges[openIndex] : null
  const popoverId = `${baseId}-popover`

  return (
    <>
      <div className={`${styles.grid} cert-badges`} data-testid="cert-badges">
        {badges.map((badge, index) => {
          const isOpen = openIndex === index
          return (
            <a
              key={`${badge.src}-${index}`}
              ref={(el) => {
                tileRefs.current[index] = el
              }}
              className={`${styles.badge} cert-badge`}
              data-testid="cert-badge"
              href={badge.href || badge.src}
              aria-expanded={isOpen}
              aria-haspopup="dialog"
              aria-controls={isOpen ? popoverId : undefined}
              onPointerDown={(event) => {
                notePointer(event, pointerType, suppressHoverUntil)
              }}
              onPointerEnter={(event) => {
                if (isRealMouseHover(event, suppressHoverUntil)) openAt(index)
              }}
              onPointerLeave={(event) => {
                if (isRealMouseHover(event, suppressHoverUntil)) {
                  const next = event.relatedTarget
                  if (next && popoverRef.current && popoverRef.current.contains(next)) return
                  scheduleClose()
                }
              }}
              onFocus={() => {
                // A tap also focuses the link; opening here would let the
                // following click toggle the popover closed immediately.
                if (pointerType.current === 'touch' || pointerType.current === 'pen') return
                openAt(index)
              }}
              onBlur={(event) => {
                const next = event.relatedTarget
                if (next && popoverRef.current && popoverRef.current.contains(next)) return
                scheduleClose()
              }}
              onClick={(event) => {
                event.preventDefault()
                event.stopPropagation()
                const type = pointerType.current
                if (type === 'touch' || type === 'pen') {
                  if (isOpen) close()
                  else openAt(index)
                } else if (!isOpen) {
                  openAt(index)
                }
              }}
            >
              <img src={badge.src} alt={badge.alt} loading="lazy" />
            </a>
          )
        })}
      </div>
      {openBadge &&
        createPortal(
          <div
            ref={popoverRef}
            id={popoverId}
            className={styles.popover}
            data-testid="cert-popover"
            role="dialog"
            aria-label={openBadge.alt || 'Certification badge'}
            onPointerEnter={(event) => {
              if (isRealMouseHover(event, suppressHoverUntil)) cancelClose()
            }}
            onPointerLeave={(event) => {
              if (isRealMouseHover(event, suppressHoverUntil)) {
                const next = event.relatedTarget
                const tile = tileRefs.current[openIndex]
                if (next && tile && tile.contains(next)) return
                scheduleClose()
              }
            }}
          >
            <div className={styles.popoverInner}>
              <a className={styles.popoverLink} href={openBadge.href || openBadge.src}>
                <img src={openBadge.src} alt={openBadge.alt} />
              </a>
              {openBadge.alt ? <p className={styles.caption}>{openBadge.alt}</p> : null}
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
