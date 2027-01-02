export type ContestEntry = {
  hio: boolean
  ctp: boolean
  coach: boolean
  longestPutt?: boolean
  amt: number
  total: number
  courseName?: string
  holeNumber?: number
  par?: number
}

const ENTRY_KEY = "teeskills_entry"
const USER_ID_KEY = "userId"
const ENROLLMENT_KEY = "teeshot_enrollment"
const USER_ID_PATTERN = /^(US|IN)_\+[1-9]\d{6,14}$/

export type EnrollmentDraft = {
  phone: string
  countryCode: "US" | "IN"
  firstName: string
  lastName: string
  phoneSessionToken: string
}

export const readEntry = (): ContestEntry | null => {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(ENTRY_KEY)
    if (!raw) return null
    return JSON.parse(raw) as ContestEntry
  } catch {
    return null
  }
}

export const writeEntry = (entry: ContestEntry) => {
  window.localStorage.setItem(ENTRY_KEY, JSON.stringify(entry))
}

export const clearEntry = () => {
  window.localStorage.removeItem(ENTRY_KEY)
}

export const getUserId = () => {
  if (typeof window === "undefined") return null
  const userId = window.localStorage.getItem(USER_ID_KEY)
  if (!userId || !USER_ID_PATTERN.test(userId)) return null
  return userId
}

export const setUserId = (userId: string) => {
  if (!USER_ID_PATTERN.test(userId)) throw new Error("Invalid user ID")
  window.localStorage.setItem(USER_ID_KEY, userId)
}

/** The saved swings list (lib/swings-cache.ts); also cleared in public/js/fairway-storage.js. */
export const SWINGS_CACHE_KEY = "teeshot_swings"

export const clearUserId = () => {
  window.localStorage.removeItem(USER_ID_KEY)
  window.localStorage.removeItem(SWINGS_CACHE_KEY)
}

export const clearSession = () => {
  clearUserId()
  // The login cookie cannot be removed from here; if this fails it only lasts until the next login.
  void fetch("/api/auth/logout", { method: "POST", keepalive: true }).catch(() => {})
  window.localStorage.removeItem("teeshot_profile")
  document.cookie = "teeshot_authed=; path=/; max-age=0"
  clearEntry()
  clearEnrollment()
}

export const writeEnrollment = (draft: EnrollmentDraft) => {
  window.sessionStorage.setItem(ENROLLMENT_KEY, JSON.stringify(draft))
}

export const readEnrollment = (): EnrollmentDraft | null => {
  if (typeof window === "undefined") return null
  try {
    const raw = window.sessionStorage.getItem(ENROLLMENT_KEY)
    return raw ? JSON.parse(raw) as EnrollmentDraft : null
  } catch {
    return null
  }
}

export const clearEnrollment = () => {
  window.sessionStorage.removeItem(ENROLLMENT_KEY)
}

export const formatMoney = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`
