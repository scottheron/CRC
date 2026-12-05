import { matchPath } from 'react-router-dom'

const matches = (path, pathname) =>
  Boolean(matchPath({ path, end: path === '/' }, pathname))

/** True when the menu item, or any of its children, is the page being viewed. */
export function isNavItemActive(item, pathname) {
  return matches(item.path, pathname) || (item.children ?? []).some((child) => matches(child.path, pathname))
}
