import type { Metadata } from 'next'
import { Fragment } from 'react'
import Link from 'next/link'
import newsData from '@/data/news.json'
import eventsData from '@/data/events.json'
import { DataStatus } from '@/components/content/DataStatus'
import { OfficialContext } from '@/components/content/OfficialContext'
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'
import { BASE_URL, canonicalUrl, normalizeHref } from '@/lib/site'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'

const pageUrl = '/news/weekly-event-tracker/'
const reviewedAt = '2026-12-16'

const officialUpdates = newsData
  .filter((item) => item.verified_status === 'Official source roundup')
  .slice(0, 6)

const liveEvent = eventsData.find((event) => event.status === 'live')
const archivedEvents = eventsData.filter((event) => event.status !== 'live')
const communityEventPages = newsData
  .filter((item) => item.verified_status === 'Community-confirmed event guide')
  .slice(0, 8)

const trackerSections = [
  {
    status: 'Confirmed',
    title: 'Official source updates',
    summary: 'Use this section only for Nintendo, The Pokémon Company, official store pages, official trailers, or clearly identified primary sources.',
  },
  {
    status: 'Live',
    title: 'Running community-confirmed event',
    summary: 'An event that a named community source documents with dates, requirements and rewards. Labelled community-confirmed because Nintendo publishes no event calendar.',
  },
  {
    status: 'Watching',
    title: 'Topics to recheck',
    summary: 'Track event-related topics that may change later, such as release bonuses, multiplayer rules, daily challenges, or official beginner tips.',
  },
  {
    status: 'Archived',
    title: 'Old or replaced information',
    summary: 'Move outdated details here when a newer source changes the wording, date, bonus, platform note, or feature explanation.',
  },
]

const recheckTopics = [
  'Release date, platform, price, file size, and store page wording',
  'Early purchase bonus availability and redemption wording',
  'Daily challenges, PC requests, and beginner-tip terminology',
  'Multiplayer, GameShare, Cloud Island, and Palette Town permissions',
]

const sourceReviewNotes = [
  'Uses official Nintendo, Pokemon, store, trailer, support, or clearly identified primary sources for confirmed event-related updates.',
  'Keeps monitoring topics separate from active events so readers can see what is confirmed and what only needs rechecking.',
  'Links recent source-backed pages instead of creating unsupported event schedules, reward lists, or countdown pages.',
  'Carries a running event only when a named community source gives its dates, requirements and rewards, and labels it community-confirmed rather than official.',
]

const claimLimits = [
  'Do not publish an active event unless the source confirms timing, reward, eligibility, and participation rules.',
  'Do not add event names, dates, reward quantities, or reset schedules from guesses or genre expectations.',
  'Do not treat archived or regional information as globally current unless the source supports that wording.',
  'Do not present a community-confirmed event as an official Nintendo announcement, because Nintendo publishes no event calendar.',
]

const faqs = [
  {
    question: 'Does Pokopia Portal publish weekly events without official confirmation?',
    answer: 'No. This tracker separates confirmed official updates from topics that need rechecking and from community-confirmed events. It does not invent weekly events, rewards, countdowns, or limited-time schedules.',
  },
  {
    question: 'What counts as a confirmed Pokopia event update?',
    answer: 'A confirmed update should come from an official Nintendo page, official Pokémon page, official store page, official trailer, or another clearly identified primary source.',
  },
  {
    question: 'Why does the tracker list a community event rather than only official ones?',
    answer: 'Nintendo publishes no event calendar for Pokémon Pokopia, so an event that a named community guide documents with dates, requirements and rewards is published under a community-confirmed label, with the source named and the archive kept separate.',
  },
  {
    question: 'Why keep a tracker if there are no confirmed weekly events?',
    answer: 'A tracker is still useful because it shows readers what has been checked, what needs rechecking, and where source-backed updates will appear without filling the site with fake news.',
  },
]

export const metadata: Metadata = {
  title: 'Pokopia Weekly Event Tracker',
  description:
    'A source-aware Pokopia weekly event tracker: the running community-confirmed event, confirmed official updates, topics to recheck, and an archive of past events.',
  alternates: {
    canonical: canonicalUrl(pageUrl),
  },
  openGraph: {
    title: 'Pokopia Weekly Event Tracker',
    description: 'Track confirmed Pokopia event-related updates without inventing unverified schedules or rewards.',
    images: ['/og-image.png'],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Weekly Event Tracker',
    description: 'Confirmed, live, watching, and archived event update tracking for Pokopia.',
    images: ['/og-image.png'],
  },
}

export default function WeeklyEventTrackerPage() {
  return (
    <main className="topic-page page-shell">
      <ArticleJsonLd
        title="Pokopia Weekly Event Tracker"
        description="A source-aware Pokopia weekly event tracker that separates confirmed official updates, topics to recheck, and archived event information."
        url={pageUrl}
        publishedAt={reviewedAt}
        modifiedAt={reviewedAt}
        image={`${BASE_URL}/og-image.png`}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'News', url: '/news/' },
          { name: 'Weekly Event Tracker', url: pageUrl },
        ]}
      />
      <ItemListJsonLd
        name="Pokopia weekly event tracking sections"
        description="Confirmed, watching, and archived sections for Pokopia event-related updates."
        url={pageUrl}
        items={trackerSections.map((section) => ({ name: section.title, url: pageUrl }))}
      />
      <FAQJsonLd title="Pokopia Weekly Event Tracker FAQ" faqs={faqs} />

      <header className="topic-hero">
        <Link href="/news/" className="back-link">Back to News</Link>
        <div style={{ marginTop: '1rem' }}>
          <span className="badge event">Event Tracker</span>
        </div>
        <h1>Pokopia Weekly Event Tracker</h1>
        <p>
          A source-aware tracker for Pokopia event-related updates. This page is designed to avoid fake event schedules by separating confirmed official information, the one running community-confirmed event, topics that need rechecking, and archived notes.
        </p>
        <div className="topic-hero-actions">
          <a href="/official/">Open official source roundups</a>
          <a href="/news/">Read source updates</a>
        </div>
      </header>

      <DataStatus
        status="One live event tracked, labelled community-confirmed"
        note="This tracker does not invent limited-time events, rewards, countdowns, or dates. The running event is published because a named community source documents its dates, requirements and rewards; Nintendo publishes no event calendar, so it is not presented as official."
        updatedAt="December 16, 2026"
      />

      <OfficialContext
        title="Event Tracking Requires Primary Sources"
        description="Use official pages for confirmed dates, bonuses, multiplayer rules, and feature names. Editorial notes should not be presented as live event data."
        links={[
          { href: '/official/release-date-platform-price/', label: 'Release details' },
          { href: '/news/pokemon-pokopia-early-purchase-bonus-ditto-rug/', label: 'Early purchase bonus' },
          { href: '/news/pokemon-pokopia-pc-requests-daily-challenges/', label: 'Daily challenges context' },
        ]}
      />

      <section className="topic-section">
        <span className="panel-kicker">Tracker Policy</span>
        <h2>Confirmed First, No Invented Events</h2>
        <p>
          Weekly event pages can help readers return to the site, but they also create a quality risk if they publish guesses as facts. Pokopia Portal should only label an event as active when a source confirms the timing, reward, and participation rules.
        </p>
        <p>
          Nintendo publishes no event calendar for Pokemon Pokopia, so most of what is known about a running event comes from named community guides that document its dates, requirements and rewards. This page tracks that event under a community-confirmed label, names the source, and keeps the archived runs separate. Official announcements stay in their own section, and topics that only need rechecking stay out of both.
        </p>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">Source Review</span>
        <h2>Event Claims Need Primary Sources</h2>
        <h3>Source basis</h3>
        <ul>
          {sourceReviewNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <h3>Claim limits</h3>
        <ul>
          {claimLimits.map((limit) => (
            <li key={limit}>{limit}</li>
          ))}
        </ul>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">Status Board</span>
        <h2>Current Event Tracking Sections</h2>
        <div className="topic-step-grid">
          {trackerSections.map((section) => (
            <article key={section.status} className="topic-step-card">
              <span className="badge source-roundup">{section.status}</span>
              <strong>{section.title}</strong>
              <p>{section.summary}</p>
            </article>
          ))}
        </div>
      </section>

      {liveEvent && (
        <section className="topic-section">
          <span className="panel-kicker">Running Now</span>
          <h2>{liveEvent.title}</h2>
          <p>
            <strong>
              {liveEvent.start_date} {liveEvent.start_time} to {liveEvent.end_date} {liveEvent.end_time}
            </strong>{' '}
            on the console clock. {liveEvent.summary}
          </p>
          <h3>What the source confirms</h3>
          <ul>
            {liveEvent.key_facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <h3>Read next</h3>
          <div className="topic-link-list">
            {liveEvent.news_slug && (
              <a href={normalizeHref(`/news/${liveEvent.news_slug}/`)}>
                <strong>Event roundup with the full schedule and exchange list</strong>
                <span>News</span>
              </a>
            )}
            {liveEvent.guide_slugs.map((slug) => (
              <a key={slug} href={normalizeHref(`/guides/${slug}/`)}>
                <strong>Step-by-step guide</strong>
                <span>{slug.replace(/^how-to-/, '').replace(/-/g, ' ')}</span>
              </a>
            ))}
            <a href={liveEvent.source_url}>
              <strong>Original source</strong>
              <span>{liveEvent.source_label}</span>
            </a>
          </div>
          <p>
            <small>{liveEvent.data_status_note}</small>
          </p>
        </section>
      )}

      <section className="topic-two-column">
        <section className="topic-section">
          <span className="panel-kicker">Confirmed Updates</span>
          <h2>Recent Source-Backed Pages</h2>
          <div className="topic-link-list">
            {officialUpdates.map((item) => (
              <a key={item.id} href={normalizeHref(`/news/${item.slug}/`)}>
                <strong>{item.title}</strong>
                <span>{item.source_label}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="topic-section">
          <span className="panel-kicker">Recheck Queue</span>
          <h2>Topics to Monitor</h2>
          <ul>
            {recheckTopics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </section>
      </section>

      {communityEventPages.length > 0 && (
        <section className="topic-section">
          <span className="panel-kicker">Community-Confirmed Event Pages</span>
          <h2>Event Roundups From Named Community Sources</h2>
          <div className="topic-link-list">
            {communityEventPages.map((item) => (
              <a key={item.id} href={normalizeHref(`/news/${item.slug}/`)}>
                <strong>{item.title}</strong>
                <span>{item.source_label}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="topic-section">
        <span className="panel-kicker">Archive</span>
        <h2>Past Events</h2>
        <p>
          These events have ended. Their dates are kept so that a rerun can be told apart from the original run, and their source is named so that the record can be checked rather than trusted.
        </p>
        <div className="topic-link-list">
          {archivedEvents.map((event) => (
            <Fragment key={event.id}>
              <a href={event.source_url}>
                <strong>{event.title}</strong>
                <span>
                  {event.end_date ? `${event.start_date} to ${event.end_date}` : event.start_date}
                  {event.deadline ? ` · code valid to ${event.deadline}` : ''} &middot; {event.summary}
                </span>
              </a>
              {event.news_slug && (
                <a href={normalizeHref(`/news/${event.news_slug}/`)}>
                  <strong>Event roundup</strong>
                  <span>What the event was, what it cost and what is left</span>
                </a>
              )}
              {event.guide_slugs.map((slug) => (
                <a key={slug} href={normalizeHref(`/guides/${slug}/`)}>
                  <strong>Step-by-step guide</strong>
                  <span>{slug.replace(/^how-to-/, '').replace(/-/g, ' ')}</span>
                </a>
              ))}
            </Fragment>
          ))}
        </div>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">Editorial Rules</span>
        <h2>How Future Event Entries Should Be Written</h2>
        <ul>
          <li>Include the official source link or clearly identify the primary source.</li>
          <li>Record the date checked and the page or trailer wording used.</li>
          <li>Separate active events, past events, and speculative topics.</li>
          <li>Do not add reward numbers, end dates, or event names unless the source confirms them.</li>
        </ul>
      </section>

      <section className="topic-faq">
        <span className="panel-kicker">FAQ</span>
        <h2>Weekly Event Tracker Questions</h2>
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </section>
    <AdsterraSlot format="banner" />
    </main>
  )
}
