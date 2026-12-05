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
  /** Event year this tournament belongs to — lets /events/<year> show the
   *  live board instead of "coming soon" while the event is running. */
  year?: number
}

// LIVE: the 2026 Texas Ringer is shooting now (Dec 4, 2026). The /live page
// polls EOS and shows scores in real time. Set back to null when it ends, then
// sync final results into src/data/events/2026.json.
export const LIVE_TOURNAMENT: LiveTournament | null = {
  id: 'bVptMG1EOFB4eWhPdnVmOXhTVm9DZz09',
  name: '2026 Texas Ringer',
  year: 2026,
}
