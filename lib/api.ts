import { loginAgain } from "@/lib/login-again"

export type CountryCode = "US" | "IN"

export type AuthMe = {
  userId?: string
  firstName?: string
  lastName?: string
  name?: string
  phone?: string
  faceImageUrl?: string | null
}

export type PendingBet = {
  betId: string
  expiresAt?: string
  courseName?: string
  holeNumber?: number
  par?: number
  betAmount?: number
  potentialPayout?: number
}

export type ShotMedia = {
  mediaKind: string | null
  mediaUrl: string
  mediaContentType: string | null
  createdAt?: string | null
  mediaUrlExpiresInSeconds?: number
}

export type SwingTraceDrill = {
  name: string | null
  howTo: string | null
  frequency: string | null
}

export type SwingTraceTip = {
  title: string | null
  text: string
  feelCue: string | null
  isStrength: boolean
  drill: SwingTraceDrill | null
}

export type SwingTrace = {
  status: string
  videoUrl?: string
  durationS?: number | null
  tips?: SwingTraceTip[]
}

export type AiCoachDrill = {
  id: string
  title: string
  purpose?: string | null
  setup?: string | null
  steps?: string[]
  feel?: string | null
  dose?: string | null
  safety?: string | null
  equipment?: string[]
  imageUrl?: string | null
}

export type SwingCompareItem = {
  key: string
  title: string
  state: string
  caption: string
  imageUrl: string
  fix?: string | null
  drill?: AiCoachDrill | null
}

export type SwingCompare = {
  items: SwingCompareItem[]
}

export type SwingPattern = {
  state: string
  headline: string
  sentence: string
  tryThis?: string | null
  drill?: AiCoachDrill | null
}

export type AiCoachSummary = {
  status: string | null
  tips?: unknown[]
  metrics?: Record<string, unknown>
  quality?: Record<string, unknown>
  scoreSummary?: {
    score?: number
    skill_band?: string
    reliable?: boolean
    confidence?: number
    caption?: string
  } | null
  narrative?: string | null
  youVsPro?: unknown[]
  fixItDrills?:
    | {
        selected_drill_ids?: string[]
        drills?: unknown[]
      }
    | unknown[]
    | null
  swingTrace?: SwingTrace | null
  swingCompare?: SwingCompare | null
  swingPattern?: SwingPattern | null
}

export type Shot = {
  shotId: string
  state: string | null
  status: string | null
  courseName: string | null
  holeNumber: number | null
  par: number | null
  /** Ball → pin, feet (canonical). */
  ballToPinFt?: number | null
  /** Tee → pin hole length that day, yards. */
  teeToPinYd?: number | null
  /** @deprecated Legacy; equals ballToPinFt / 3 yards. */
  distanceToPin: number | null
  /** @deprecated Legacy; use ballToPinFt. */
  distanceToHoleYd?: number | null
  /** @deprecated Legacy; use ballToPinFt. */
  distanceToHoleFt?: number | null
  /** @deprecated Legacy. */
  distanceToHoleInches?: number | null
  ballSpeedMph: number | null
  launchAngleDeg: number | null
  carryDistanceYd: number | null
  totalDistanceYd: number | null
  ballInHole: boolean | null
  ballOnGreen?: boolean | null
  holeVerdict: string | null
  betAmount: number | null
  potentialPayout: number | null
  dailyContest?: boolean | null
  contestFee?: number | null
  mediaKind?: string | null
  mediaUrl: string | null
  mediaContentType?: string | null
  mediaItems?: ShotMedia[]
  aiCoachRequested?: boolean | null
  aiCoach?: AiCoachSummary | null
  createdAt: string
  processedAt: string | null
  publishedAt?: string | null
  resultPayload?: Record<string, unknown> | null
  holeEvidence?: Record<string, unknown> | null
}

export type LeaderboardPagination = {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export type LeaderboardRow = {
  id: string
  rank: number
  shotId: string | null
  userId?: string | null
  displayName: string | null
  initials?: string | null
  faceImage?: string | null
  courseName: string | null
  distanceToPin?: number | null
  distanceYd?: number | null
  distanceFt?: number | null
  distanceInches?: number | null
  processedAt?: string | null
  windowStart?: string | null
  windowEnd?: string | null
  announcedAt?: string | null
  entryCount?: number
  prizeWon?: number | null
  contestType?: "hio" | "ctp" | null
}

export type HoleInOneWinnersOut = {
  timezone?: string
  rows: LeaderboardRow[]
  courses?: string[]
}

export type CourseLeaderboardOut = {
  timezone?: string
  mode?: "test" | "production"
  windowMinutes?: number
  windowStart?: string
  windowEnd?: string
  nextAnnouncementAt?: string
  displaySource?: "champions" | "inprogress"
  featuredWindowStart?: string
  featuredWindowEnd?: string
  maxRank?: number
  entryCount: number
  poolAmount: number
  courses?: string[]
  rows: LeaderboardRow[]
  pagination?: LeaderboardPagination
}

export type CourseWinnersListOut = {
  rows: LeaderboardRow[]
  pagination?: LeaderboardPagination
  timezone?: string
  maxRank?: number
}

const DEFAULT_REQUEST_TIMEOUT_MS = 12_000

const request = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
  const { signal: externalSignal, headers, ...restInit } = init
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_REQUEST_TIMEOUT_MS)
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort()
    else externalSignal.addEventListener("abort", () => controller.abort(), { once: true })
  }

  let response: Response
  try {
    response = await fetch(path, {
      ...restInit,
      signal: controller.signal,
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...(headers || {})
      }
    })
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timed out — check your connection or API URL")
    }
    throw error
  } finally {
    clearTimeout(timeoutId)
  }
  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    loginAgain(data.code)
    const message = data.message || data.error || `Request failed (${response.status})`
    const error = new Error(message) as Error & { status?: number; code?: string }
    error.status = response.status
    error.code =
      (typeof data.code === "string" && data.code) ||
      (typeof data.error === "string" && data.error.startsWith("FACE_") ? data.error : undefined)
    throw error
  }

  return data as T
}

export const api = {
  auth: {
    sendOtp: (phone: string, countryCode: CountryCode) =>
      request<{ success: boolean }>("/api/auth/send-otp", {
        method: "POST",
        body: JSON.stringify({ phone, countryCode })
      }),
    verifyOtp: (phone: string, countryCode: CountryCode, code: string) =>
      request<{
        phoneSessionToken: string
        userId: string
        needsFaceEnrollment: boolean
      }>("/api/auth/verify-otp", {
        method: "POST",
        body: JSON.stringify({ phone, countryCode, code })
      }),
    register: (body: {
      phone: string
      countryCode: CountryCode
      firstName: string
      lastName: string
      phoneSessionToken: string
      faceImages: { center: string; left: string; right: string }
    }) =>
      request<{ userId: string }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(body)
      }),
    me: (userId: string) =>
      request<AuthMe>(`/api/auth/me?userId=${encodeURIComponent(userId)}`)
  },
  face: {
    poseCheck: (image: string) =>
      request<{
        ok?: boolean
        frames?: { ok?: boolean; yaw?: number; reason?: string }[]
      }>("/api/face/pose-check", {
        method: "POST",
        body: JSON.stringify({ images: [image] })
      }),
    poseCheckFrame: async (image: string) => {
      try {
        const data = await api.face.poseCheck(image)
        const frame = Array.isArray(data.frames) ? data.frames[0] : null
        if (!frame || !frame.ok || typeof frame.yaw !== "number") {
          return { ok: false as const, reason: frame?.reason || "No face detected" }
        }
        return { ok: true as const, yaw: frame.yaw }
      } catch (requestError) {
        return {
          ok: false as const,
          reason: requestError instanceof Error ? requestError.message : "Face check failed"
        }
      }
    }
  },
  payments: {
    eligibility: (userId: string) =>
      request<{ canPlaceBet: boolean; reason?: string; bet?: PendingBet }>(
        `/api/payments/bet-eligibility?userId=${encodeURIComponent(userId)}`
      ),
    createIntent: (body: {
      amount: number
      userId: string
      betDetails: Record<string, unknown>
    }) =>
      request<{ clientSecret: string; paymentIntentId: string }>(
        "/api/payments/create-intent",
        { method: "POST", body: JSON.stringify(body) }
      ),
    confirm: (body: {
      paymentIntentId: string
      userId: string
      betDetails: Record<string, unknown>
    }) =>
      request<{ success: boolean; betId: string }>("/api/payments/confirm", {
        method: "POST",
        body: JSON.stringify(body)
      })
  },
  shots: {
    list: (userId: string, limit = 50, offset = 0) =>
      request<{ shots: Shot[]; total: number }>(
        `/api/shots?userId=${encodeURIComponent(userId)}&limit=${limit}&offset=${offset}&view=player`
      ),
    get: async (userId: string, shotId: string) => {
      const data = await request<{ shot?: Shot } & Shot>(
        `/api/shots/${encodeURIComponent(shotId)}?userId=${encodeURIComponent(userId)}&view=player`
      )
      if (data.shot && typeof data.shot === "object") return data.shot
      if (typeof data.shotId === "string") return data as Shot
      throw new Error("Shot not found")
    },
    share: (userId: string, shotId: string) =>
      request<{ success: boolean; shotId: string }>(
        `/api/shots/${encodeURIComponent(shotId)}/share?userId=${encodeURIComponent(userId)}`,
        { method: "POST" }
      ),
    getPublic: async (shotId: string) => {
      const data = await request<{ shot?: Shot } & Shot>(
        `/api/public/shots/${encodeURIComponent(shotId)}`
      )
      if (data.shot && typeof data.shot === "object") return data.shot
      if (typeof data.shotId === "string") return data as Shot
      throw new Error("Shot not found")
    }
  },
  leaderboard: {
    live: (
      page = 1,
      limit = 20,
      courseName?: string,
      view?: "inprogress" | "champions"
    ) => {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) })
      if (courseName) params.set("courseName", courseName)
      if (view) params.set("view", view)
      return request<CourseLeaderboardOut>(`/api/leaderboard/live?${params}`)
    },
    winners: (
      page = 1,
      limit = 100,
      courseName?: string,
      date?: string,
      includeCurrent = false
    ) => {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) })
      if (courseName) params.set("courseName", courseName)
      if (date) params.set("date", date)
      if (includeCurrent) params.set("includeCurrent", "true")
      return request<CourseWinnersListOut>(`/api/leaderboard/winners?${params}`)
    },
    winner: (winnerId: string) =>
      request<{ winner: LeaderboardRow }>(
        `/api/leaderboard/winners/${encodeURIComponent(winnerId)}`
      ),
    contestShot: async (shotId: string) => {
      const data = await request<{ shot?: Shot } & Shot>(
        `/api/leaderboard/shots/${encodeURIComponent(shotId)}`
      )
      if (data.shot && typeof data.shot === "object") return data.shot
      if (typeof data.shotId === "string") return data as Shot
      throw new Error("Shot not found")
    },
    courses: () => request<{ courses: string[] }>("/api/leaderboard/courses"),
    hioWinners: (courseName?: string, date?: string) => {
      const params = new URLSearchParams()
      if (courseName) params.set("courseName", courseName)
      if (date) params.set("date", date)
      const query = params.toString()
      return request<HoleInOneWinnersOut>(
        `/api/leaderboard/hio-winners${query ? `?${query}` : ""}`
      )
    }
  },
  contests: {
    prizePot: () =>
      request<{ prizePot: number; participants: number }>(
        "/api/contests/current-prize-pot"
      )
  },
  support: {
    categories: () =>
      request<{ categories: { key: string; label: string }[] }>(
        "/api/support/categories"
      ),
    createTicket: (body: {
      userId?: string
      phone?: string
      countryCode?: CountryCode
      contactName?: string
      category: string
      categoryOther?: string
      subject?: string
      description: string
    }) =>
      request<{ ticket: SupportTicket }>("/api/support/tickets", {
        method: "POST",
        body: JSON.stringify(body)
      }),
    listTickets: (userId: string, limit = 50, offset = 0) =>
      request<{ tickets: SupportTicket[]; total: number }>(
        `/api/support/tickets?userId=${encodeURIComponent(userId)}&limit=${limit}&offset=${offset}`
      ),
    getTicket: (userId: string, ticketNumber: string) =>
      request<{ ticket: SupportTicket; messages: SupportTicketMessage[] }>(
        `/api/support/tickets/${encodeURIComponent(ticketNumber)}?userId=${encodeURIComponent(userId)}`
      )
  }
}

export type SupportTicketStatus = "open" | "in_progress" | "resolved" | "closed"

export type SupportTicket = {
  ticketId: string
  ticketNumber: string
  userId?: string | null
  phone?: string
  countryCode?: string | null
  contactName?: string | null
  category: string
  categoryOther?: string | null
  subject?: string | null
  description: string
  status: SupportTicketStatus
  resolvedAt?: string | null
  closedAt?: string | null
  createdAt: string
  updatedAt: string
}

export type SupportTicketMessage = {
  messageId: string
  ticketId: string
  authorType: "user" | "admin" | "system"
  authorAdminName?: string | null
  body: string
  visibleToUser: boolean
  createdAt: string
}
