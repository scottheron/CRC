import { useEffect } from 'react'
import { site } from '../data/site'

/** Sets the browser tab title to "<title> | CRC Technologies". */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : site.name
  }, [title])
}
