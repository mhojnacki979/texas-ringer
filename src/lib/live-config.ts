/**
 * The tournament currently shown on the /live page.
 *
 * Set `id` to the EOS tournament id (the long token in a tournament's EOS URL)
 * when an event is running; set the whole export to null between events to show
 * the "no live event" state. Scores update automatically while live — this only
 * points at which tournament. Changing it requires a redeploy (static site).
 */
export interface LiveTournament {
  id: string
  name: string
}

// No event live right now — the 2026 Next Gen (Aug 29, 2026) is over and its
// final results are on the results page (src/data/nextgen/2026.json). To go
// live for the next event, set this to { id, name } and push; set back to null
// when it ends.
export const LIVE_TOURNAMENT: LiveTournament | null = null
