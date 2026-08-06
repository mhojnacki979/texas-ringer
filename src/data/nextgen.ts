/**
 * Texas Ringer: The Next Gen — the youth series, synced from the same Eyes on
 * Score pipeline as the flagship event. Kept in its own module (and JSON folder)
 * so the two series never collide on year: both have a 2025 event.
 */
import type { AnnualEvent } from './events'
import nextgen2026 from './nextgen/2026.json'
import nextgen2025 from './nextgen/2025.json'

const NEXTGEN_EVENTS: AnnualEvent[] = [nextgen2026 as AnnualEvent, nextgen2025 as AnnualEvent]

export function listNextGenEvents(): AnnualEvent[] {
  return NEXTGEN_EVENTS
}

export function getNextGenEvent(year: number): AnnualEvent | null {
  return NEXTGEN_EVENTS.find((e) => e.year === year) ?? null
}
