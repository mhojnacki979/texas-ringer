import Link from 'next/link'
import type { AnnualEvent } from '@/data/events'
import { listEvents } from '@/data/events'
import { listNextGenEvents } from '@/data/nextgen'
import { asset } from '@/lib/asset'
import { LIVE_TOURNAMENT } from '@/lib/live-config'

/** One results card. `href` differs per series so the two 2025 events never collide. */
function EventCard({ event, href }: { event: AnnualEvent; href: string }) {
  if (event.comingSoon) {
    // This event is shooting right now — surface the live state instead of
    // "coming soon" and lead straight to the event page's live board.
    if (LIVE_TOURNAMENT !== null && LIVE_TOURNAMENT.year === event.year) {
      return (
        <Link href={href} className="series-card series-card-live">
          <h3 className="series-card-name">{event.name}</h3>
          <span className="series-card-live-badge">
            <span className="live-dot" aria-hidden="true" />
            Live now
          </span>
          <span className="series-card-live-cta">View live scores →</span>
        </Link>
      )
    }
    return (
      <Link href={href} className="series-card series-card-soon">
        <h3 className="series-card-name">{event.name}</h3>
        <span className="series-card-soon-badge">Scores coming soon!</span>
      </Link>
    )
  }
  return (
    <Link href={href} className="series-card">
      <h3 className="series-card-name">{event.name}</h3>
      <p className="series-card-format">
        {event.venue} · {event.date}
      </p>
      <div className="series-card-stats">
        <div>
          <span className="stat-label">Divisions</span>
          <span className="stat-value">{event.divisions.length}</span>
        </div>
        <div>
          <span className="stat-label">Archers</span>
          <span className="stat-value">{event.archers}</span>
        </div>
      </div>
    </Link>
  )
}

interface SeriesColumn {
  label: string
  logo: string
  logoAlt: string
  events: AnnualEvent[]
  /** Route prefix for this series' event pages. */
  hrefFor: (event: AnnualEvent) => string
}

export default function HomePage() {
  const columns: SeriesColumn[] = [
    {
      label: 'The Texas Ringer',
      logo: '/brand/ringer-wordmark.png',
      logoAlt: 'The Texas Ringer',
      events: listEvents(),
      hrefFor: (e) => `/events/${e.year}`,
    },
    {
      label: 'The Next Gen',
      logo: '/brand/ringer-nextgen-wordmark.png',
      logoAlt: 'Texas Ringer: The Next Gen',
      events: listNextGenEvents(),
      hrefFor: (e) => `/nextgen/events/${e.year}`,
    },
  ]

  return (
    <>
      <span className="eyebrow">Texas Archery</span>
      <h1 className="page-title">Results</h1>
      <p className="page-subtitle">
        Brackets, champions, and qualification standings — the flagship Ringer and the Next Gen
      </p>
      <div className="series-columns">
        {columns.map((col) => (
          <section key={col.label} className="series-column" aria-label={col.label}>
            <div className="series-column-head">
              <img src={asset(col.logo)} alt={col.logoAlt} className="series-column-logo" />
            </div>
            <div className="series-column-cards">
              {col.events.map((e) => (
                <EventCard key={e.year} event={e} href={col.hrefFor(e)} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
