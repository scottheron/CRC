/** Helpers for certification badge grids and the preview popover. */

const GRID_RE = /<div class="cert-badges"[^>]*>[\s\S]*?<\/div>/i

function getAttr(attrs, name) {
  const match = attrs.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*"([^"]*)"`, 'i'))
  return match ? match[1] : ''
}

/** Pull the cert-badge grid out of rendered bio HTML so it can be a React component. */
export function extractCertBadges(html) {
  if (!html) return { html, badges: null }
  const match = html.match(GRID_RE)
  if (!match) return { html, badges: null }
  const badges = []
  const tileRe = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi
  let tile
  while ((tile = tileRe.exec(match[0]))) {
    const attrs = tile[1]
    if (!/\bcert-badge\b/.test(attrs)) continue
    const img = tile[2].match(/<img\b([^>]*)>/i)
    const imgAttrs = img ? img[1] : ''
    badges.push({
      href: getAttr(attrs, 'href'),
      src: getAttr(imgAttrs, 'src'),
      alt: getAttr(imgAttrs, 'alt') || '',
    })
  }
  if (!badges.length) return { html, badges: null }
  return { html: html.replace(GRID_RE, ''), badges }
}

const GAP = 8
const MARGIN = 8

/** Position a fixed popover next to `anchor`, flipped/shifted so it stays in the viewport. */
export function placePopover(anchor, popover, { gap = GAP, margin = MARGIN } = {}) {
  const tr = anchor.getBoundingClientRect()
  const vw = window.innerWidth
  const vh = window.innerHeight
  const pr = popover.getBoundingClientRect()
  const pw = pr.width
  const ph = pr.height

  let left = tr.left + tr.width / 2 - pw / 2
  left = Math.max(margin, Math.min(left, vw - margin - pw))

  const below = tr.bottom + gap
  const above = tr.top - gap - ph
  let top
  if (below + ph <= vh - margin) {
    top = below
  } else if (above >= margin) {
    top = above
  } else {
    const roomBelow = vh - margin - below
    const roomAbove = tr.top - gap - margin
    top = roomBelow >= roomAbove ? below : above
    top = Math.max(margin, Math.min(top, vh - margin - ph))
  }

  popover.style.left = `${Math.round(left)}px`
  popover.style.top = `${Math.round(top)}px`
}

const HOVER_SUPPRESS_MS = 1200

/** Record the pointer type and suppress hover after a tap (compat mouse events). */
export function notePointer(event, pointerTypeRef, suppressHoverUntilRef) {
  const type = event.pointerType || pointerTypeRef.current
  pointerTypeRef.current = type
  if (type === 'touch' || type === 'pen') {
    suppressHoverUntilRef.current = Date.now() + HOVER_SUPPRESS_MS
  }
}

export function isRealMouseHover(event, suppressHoverUntilRef) {
  return event.pointerType === 'mouse' && Date.now() >= suppressHoverUntilRef.current
}
