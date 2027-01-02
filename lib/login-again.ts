import { clearSession, getUserId } from "@/lib/storage"

const PRIVATE_PAGE = /^\/(m|web)\/(play|checkout|my-swings|my-wins|shot-result|coaching)(\/|\.|$)/

/**
 * The server no longer accepts this player's login: forget it, and on a page that needs one ask for it again.
 * The same rule for the pages made from content/ is in public/js/fairway-api-client.js.
 */
export function loginAgain(code: unknown) {
  if (typeof window === "undefined" || (code !== "LOGIN_REQUIRED" && code !== "WRONG_PLAYER")) return
  // Several requests can be refused at once: forget the login only once.
  if (getUserId()) clearSession()
  const section = PRIVATE_PAGE.exec(window.location.pathname)?.[1]
  if (!section) return
  const next = encodeURIComponent(window.location.pathname + window.location.search)
  window.location.replace(`/${section}/login?next=${next}`)
}
