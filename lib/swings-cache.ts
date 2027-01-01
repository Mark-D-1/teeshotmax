import type { Shot } from "@/lib/api";
import { SWINGS_CACHE_KEY } from "@/lib/storage";

/** The pictures' links stop working after some hours, so an older copy is not shown. */
const MAX_AGE_MS = 3 * 60 * 60 * 1000;

/** The last swings list this player saw on this device: shown at once while the fresh one loads. Cleared on log out. */
export function readSavedSwings(uid: string): Shot[] | null {
  try {
    const saved = JSON.parse(localStorage.getItem(SWINGS_CACHE_KEY) || "null");
    if (!saved || saved.uid !== uid || !Array.isArray(saved.shots)) return null;
    const age = Date.now() - saved.savedAt;
    return age >= 0 && age < MAX_AGE_MS ? saved.shots : null;
  } catch {
    return null;
  }
}

export function saveSwings(uid: string, shots: Shot[]) {
  try {
    localStorage.setItem(SWINGS_CACHE_KEY, JSON.stringify({ uid, savedAt: Date.now(), shots }));
  } catch {
    /* No room or storage is off: the list simply loads as usual. */
  }
}
