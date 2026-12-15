import type { Metadata } from 'next'
import Link from 'next/link'
import { DataStatus } from '@/components/content/DataStatus'
import { BreadcrumbJsonLd, FAQJsonLd, ArticleJsonLd } from '@/components/seo/JsonLd'
import { BASE_URL, canonicalUrl, normalizeHref } from '@/lib/site'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'
import { pokedexScope } from '@/lib/pokedexPublishing'

const pageUrl = '/features/pokopia-guide-app/'
const reviewedAt = '2026-08-11'

const faqs = [
  {
    question: 'Is Pokopia Cloud free to use?',
    answer: 'Yes. Pokopia Cloud is a free, browser-based wiki and planning tool. No download, no account required, no premium tier for core features.',
  },
  {
    question: 'Do I need to download an app to use Pokopia Cloud?',
    answer: 'No. Pokopia Cloud runs entirely in your browser. Bookmark the site on any device and use it like an app — no app store, no installation.',
  },
  {
    question: 'Is Pokopia Cloud better than Reddit or Discord for Pokopia guides?',
    answer: 'Pokopia Cloud is structured differently. Reddit and Discord are community forums where information gets lost in threads. Pokopia Cloud organizes every guide, database entry, and tool in one searchable place. No digging through pages of comments to find what you need.',
  },
  {
    question: 'Does Pokopia Cloud work on a phone?',
    answer: 'Yes. The site is responsive and works on mobile browsers. The Pokemon Tracker, Collection Checklist, Habitat Planner, and Crafting Checklist are all mobile-friendly — no install needed.',
  },
  {
    question: 'Is the information on Pokopia Cloud accurate?',
    answer: 'Pokopia Cloud uses a combination of officially confirmed Nintendo and Pokemon information, editorial review, and community-sourced guides that are reviewed before publication. DataStatus notes flag information that is still being verified.',
  },
]

const keyFeatures = [
  {
    title: 'Pokemon Tracker',
    description: `Search the ${pokedexScope.reviewed_here} reviewed Pokemon records by name, type, specialty, and habitat, then open the entry for the one you want.`,
    href: '/tools/spawn-tracker/',
  },
  {
    title: 'Collection Checklist',
    description: 'Tick off the Pokemon you have befriended and see what is still missing. Your list stays in your own browser.',
    href: '/tools/team-builder/',
  },
  {
    title: 'Habitat Planner',
    description: 'Pick a habitat to see the Pokemon the source-checked Pokedex records for it, or search a Pokemon to see where it is recorded.',
    href: '/tools/habitat-planner/',
  },
  {
    title: 'Crafting Checklist',
    description: 'Track the items you have made and open the checked guide for each one. No invented ingredient tables or buff effects.',
    href: '/tools/recipe-calculator/',
  },
]

const relatedPages = [
  // /guides/beginner-route/ is quarantined (noindex), so this indexable page
  // points at the verified beginner guide instead.
  { name: 'Official Beginner Tips', url: '/official/official-beginner-tips/' },
  { name: 'Pokemon Database', url: '/pokedex/' },
  { name: 'Planning Tools', url: '/tools/' },
  { name: 'Verified Pokemon index', url: '/pokedex/' },
]

export const metadata: Metadata = {
  title: 'Pokopia Guide App – The Best Pokopia Wiki and Planning Tools | Pokopia Cloud',
  description: 'Pokopia Cloud is a structured free guide app for Pokopia players. Browse the Pokemon database, habitat routes, recipes, and planning tools in any browser on phone or desktop.',
  keywords: [
    'pokopia guide app',
    'pokopia wiki app',
    'best pokopia guide',
    'pokopia app',
    'pokopia planning tools',
    'pokopia cloud',
    'pokopia wiki',
    'pokopia database',
    'pokopia spawn tracker',
    'pokopia team builder',
  ],
  alternates: {
    canonical: canonicalUrl(pageUrl),
  },
  openGraph: {
    title: 'Pokopia Guide App – The Best Pokopia Wiki and Planning Tools',
    description: 'Pokopia Cloud is a structured free guide app for Pokopia players. No download or install is required.',
    images: ['/og-image.png'],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Guide App – The Best Pokopia Wiki and Planning Tools',
    description: 'Pokopia Cloud is a structured free guide app for Pokopia players. No download or install is required.',
    images: ['/og-image.png'],
  },
}

export default function PokopiaGuideAppPage() {
  return (
    <main className="topic-page page-shell">
      <ArticleJsonLd
        title="Pokopia Guide App – The Best Pokopia Wiki and Planning Tools"
        description="Pokopia Cloud is a structured free guide app for Pokopia players. Browse the Pokemon database, habitat records, source-backed crafting guides, and planning tools with no download required."
        url={pageUrl}
        publishedAt={reviewedAt}
        modifiedAt={reviewedAt}
        image={`${BASE_URL}/og-image.png`}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Features', url: '/features/' },
          { name: 'Pokopia Guide App', url: pageUrl },
        ]}
      />
      <FAQJsonLd title="Pokopia Guide App FAQ" faqs={faqs} />

      <header className="topic-hero">
        <Link href="/features/" className="back-link">Back to Features</Link>
        <div style={{ marginTop: '1rem' }}>
          <span className="badge source-roundup">Guide App</span>
        </div>
        <h1>The Pokopia Guide App — Your All-in-One Pokopia Wiki in the Browser</h1>
        <p>
          Pokopia Cloud is a structured free guide app for Pokopia players. It brings together a Pokemon database, habitat records, source-backed crafting guides, and planning tools in one place — no download, no install, no account. Open the browser and start using it.
        </p>
        <div className="topic-hero-actions">
          <a href="/pokedex/">Browse Pokemon database</a>
          <a href="/tools/">Open planning tools</a>
        </div>
      </header>

      <DataStatus
        status="Editorial database — community guides reviewed before publication"
        note="Pokopia Cloud combines officially confirmed information with editorial content. DataStatus notes flag any information still under review. Tools and calculators reflect current wiki data."
        updatedAt="August 11, 2026"
      />

      <section className="topic-section">
        <span className="panel-kicker">What You Get</span>
        <h2>Everything the Wiki Covers</h2>
        <p>
          Pokopia Cloud is built around a structured database that other fan communities lack. Instead of searching Reddit or Discord for a fragment of information, you browse organized pages:
        </p>
        <ul>
          <li><strong>Pokemon database</strong> — {pokedexScope.reviewed_here} reviewed Pokemon with their types, specialties, and the habitat each one is recorded in.</li>
          <li><strong>Habitat records</strong> — every habitat name the Pokedex uses, with the Pokemon recorded for it.</li>
          <li><strong>Crafting guides</strong> — source-checked guides for materials, crops, cooking, and each item, with the sources behind them.</li>
          <li><strong>Planning tools</strong> — Pokemon Tracker, Collection Checklist, Habitat Planner, Crafting Checklist.</li>
          <li><strong>Guides</strong> — source-backed guides for collecting, habitats, crafting, towns, updates, and DLC.</li>
        </ul>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">App-Like Features</span>
        <h2>Tools That Work Like a Dedicated App</h2>
        <p>
          Pokopia Cloud includes planning tools that rival dedicated apps — and none of them require an install:
        </p>
        <div className="topic-step-grid">
          {keyFeatures.map((feature) => (
            <article key={feature.title} className="topic-step-card">
              <strong>{feature.title}</strong>
              <p>{feature.description}</p>
              <Link href={normalizeHref(feature.href)} className="card-link">Use {feature.title.toLowerCase()}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">Compared to Other Options</span>
        <h2>Why Pokopia Cloud Beats Reddit and Discord</h2>
        <div className="topic-two-column">
          <div>
            <h3>Community Forums</h3>
            <ul className="topic-link-list">
              <li>Information is buried in threads and comments</li>
              <li>No guaranteed search accuracy — top answer may be outdated</li>
              <li>New players ask the same questions repeatedly</li>
              <li>No structured database for Pokemon or habitats</li>
              <li>Signal lost in noise — helpful tips disappear fast</li>
            </ul>
          </div>
          <div>
            <h3>Pokopia Cloud</h3>
            <ul className="topic-link-list">
              <li>Organized, searchable database — every entry has a page</li>
              <li>Guides reviewed before publication, not upvoted from anecdote</li>
              <li>Always available — no signal lost in threads</li>
              <li>Planning tools work on mobile without install</li>
              <li>Internal linking connects related Pokemon, guides, and tools</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">Getting Started</span>
        <h2>How to Use Pokopia Cloud</h2>
        <div className="topic-step-grid">
          <article className="topic-step-card">
            <strong>1. Bookmark the site</strong>
            <p>Add pokopia.cloud to your bookmarks on phone and desktop. It works like an app from there.</p>
          </article>
          <article className="topic-step-card">
            <strong>2. Use the search bar</strong>
            <p>Search for any Pokemon, habitat, or guide topic. Results are structured pages, not comment threads.</p>
          </article>
          <article className="topic-step-card">
            <strong>3. Start with the beginner guide</strong>
            <p>New to Pokopia? The official beginner guide gives you a confirmed starting path without invented mechanics.</p>
            <Link href="/official/official-beginner-tips/" className="card-link">Read beginner guide</Link>
          </article>
        </div>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">Mobile Experience</span>
        <h2>Works on Your Phone Browser</h2>
        <p>
          Pokopia Cloud is built for mobile. Every page is responsive, and the planning tools are touch-friendly. Open the site on your phone, bookmark it, and use it the same way you would a downloaded app. There is no install step, no app store approval, and no update to manage.
        </p>
        <p>
          The Pokemon Tracker, Collection Checklist, Habitat Planner, and Crafting Checklist all work on smaller screens. You get structured data and planning tools without filling your phone storage.
        </p>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">Online vs Offline</span>
        <h2>Why Some Features Need a Connection</h2>
        <p>
          Pokopia Cloud is a web-based wiki. Core pages load and display cached content where possible, but some features require an active connection:
        </p>
        <ul>
          <li><strong>Search</strong> — live search queries the database directly.</li>
          <li><strong>Planning tools</strong> — the tracker and checklists read the reviewed Pokedex records.</li>
          <li><strong>Guide updates</strong> — editorial content is reviewed and updated regularly online.</li>
        </ul>
        <p>
          Pages you have previously visited will load quickly, but for the most accurate Pokemon and habitat information, a connection ensures you see the latest reviewed content.
        </p>
      </section>

      <section className="topic-section">
        <span className="panel-kicker">Related Content</span>
        <h2>Keep Exploring Pokopia Cloud</h2>
        <div className="topic-resource-grid">
          {relatedPages.map((item) => (
            <Link key={item.url} href={normalizeHref(item.url)} className="card">
              <h3>{item.name}</h3>
              <p>Explore {item.name.toLowerCase()} on Pokopia Cloud.</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="topic-faq">
        <span className="panel-kicker">FAQ</span>
        <h2>Guide App Questions</h2>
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
