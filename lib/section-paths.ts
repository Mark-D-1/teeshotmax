export type Section = "web" | "m"

export function sectionFromVariant(variant: Section): Section {
  return variant
}

export function basePath(variant: Section): `/${Section}` {
  return variant === "m" ? "/m" : "/web"
}

export function shotResultPath(variant: Section, shotId: string) {
  return `${basePath(variant)}/shot-result/${encodeURIComponent(shotId)}`
}

export function coachingPath(variant: Section, shotId: string) {
  return `${basePath(variant)}/coaching/${encodeURIComponent(shotId)}`
}