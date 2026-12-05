import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getEvent } from '@/data/events'
import { listEvents } from '@/data/events'
import { LIVE_TOURNAMENT } from '@/lib/live-config'
import { EventBoards } from './event-boards'
import { LiveBoard } from '../../live/live-board'

export const metadata: Metadata = {
  robots: { index: true, follow: true },
}

// Pre-render one static page per event year; reject any other year.
export function generateStaticParams() {
  return listEvents().map((e) => ({ year: String(e.year) }))
}

export const dynamicParams = false

interface EventPageProps {
  params: Promise<{ year: string }>
}

export default async function EventPage({ params }: EventPageProps) {
  const { year } = await params
  const event = getEvent(Number(year))
  if (event === null) notFound()

  if (event.comingSoon) {
    // Event hasn't been finalized into static JSON yet — but if it's the one
    // shooting now, show the live board here instead of "coming soon" so this
    // page reflects scores in real time.
    const live = LIVE_TOURNAMENT
    if (live !== null && live.year === Number(year)) {
      return (
        <>
          <Link href="/" className="back-link">
            ← All results
          </Link>
          <span className="eyebrow">Live Scoring</span>
          <h1 className="page-title">{event.name}</h1>
          <p className="page-subtitle">
            Scores update automatically as the event progresses
          </p>
          <LiveBoard tournament={live} />
        </>
      )
    }
    return (
      <>
        <Link href="/" className="back-link">
          ← All results
        </Link>
        <span className="eyebrow">{event.venue}</span>
        <h1 className="page-title">{event.name}</h1>
        <p className="page-subtitle">Scores coming soon!</p>
      </>
    )
  }

  return (
    <>
      <Link href="/" className="back-link">
        ← All results
      </Link>
      <span className="eyebrow">{event.venue} · {event.date}</span>
      <h1 className="page-title">{event.name}</h1>
      <p className="page-subtitle">
        {event.divisions.length} divisions · {event.archers} archers · single-elimination brackets
      </p>
      <EventBoards divisions={event.divisions} />
    </>
  )
}
