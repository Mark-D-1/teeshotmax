/** Minimal demo types used by shotsUi tag helpers (API shots use lib/api Shot). */
export type Shot = {
  games: { hio: boolean; ctp: boolean }
  coaching: boolean
  won: { hio: boolean; ctp: boolean }
}