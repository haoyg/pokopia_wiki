import type { Metadata } from 'next'
import { canonicalUrl } from '@/lib/site'
import { BreadcrumbJsonLd, WebPageJsonLd } from '@/components/seo/JsonLd'
import adsterraConfig from '../../../config/adsterra.json'

const advertisingEnabled = adsterraConfig.enabled

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the Pokopia Portal privacy policy, including information about analytics, advertising, cookies, and contact options.',
  alternates: {
    canonical: canonicalUrl('/privacy-policy'),
  },
}

export default function PrivacyPolicyPage() {
  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>
      <WebPageJsonLd
        type="WebPage"
        name="Privacy Policy"
        description="Pokopia Portal privacy policy covering analytics, advertising, cookies, advertising providers, user consent, and contact options."
        url="/privacy-policy/"
        dateModified="2026-12-05"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Privacy Policy', url: '/privacy-policy/' },
        ]}
      />
      <article>
        <p style={{ color: '#666', fontSize: '0.875rem' }}>Last updated: December 5, 2026</p>
        <h1 style={{ marginTop: '0.5rem' }}>Privacy Policy</h1>

        <p style={{ marginTop: '1.5rem' }}>
          Pokopia Portal is a gaming information website that publishes guides, wiki pages, tools, and news for Pokopia players. This policy explains what information may be collected when you use this website and how that information is handled.
        </p>

        <h2 style={{ marginTop: '2rem' }}>Information We Collect</h2>
        <p>
          Hosting infrastructure may process basic technical information such as browser type, device type, requested pages, referral URLs, IP-derived approximate region, and security or performance data. Pokopia Portal does not request GPS, Wi-Fi, cell-tower, or other precise-location permission through the website.
        </p>

        <h2 style={{ marginTop: '2rem' }}>Analytics (Microsoft Clarity)</h2>
        <p>
          Pokopia Portal uses Microsoft Clarity, a session-recording and heatmap service from Microsoft Corporation, to understand which pages are confusing and where visitors get stuck. Clarity is loaded only after you accept it in the consent banner. Until you accept, no Clarity script is downloaded and no Clarity data is collected.
        </p>
        <p>
          If you accept, Microsoft Clarity may collect the pages you visit, the referring site, your approximate region, your browser and device type, and recordings of your session. Clarity masks text fields and does not collect precise GPS location. You can decline, or withdraw your consent later, with the &ldquo;Cookie &amp; analytics settings&rdquo; button in the footer; declining or withdrawing also deletes the first-party cookies Clarity set.
        </p>
        <p>
          Microsoft acts as a processor for this data and handles it under the Microsoft Privacy Statement and the Microsoft Products and Services Data Protection Addendum. Read more at <a href="https://learn.microsoft.com/en-us/privacy/policies/privacy-statement">Microsoft&apos;s privacy statement</a>.
        </p>

        <h2 style={{ marginTop: '2rem' }}>Cookies and Advertising</h2>
        {advertisingEnabled ? (
          <>
            <p>
              Pokopia Portal loads display advertising from <strong>Adsterra</strong> on guide, wiki, news, official-source, pokedex, and feature pages. Ads do not appear on the home page, planning tools, search, or the policy and contact pages.
            </p>
            <p>
              Adsterra and its partners may use cookies, local storage, IP addresses, and other identifiers to select, serve, measure, and prevent fraud in advertising. These identifiers are used to deliver the ads you see, to limit how often the same ad is shown, and to report aggregated advertising performance.
            </p>
            <p>
              Pokopia Portal does not load Google AdSense or Google Analytics. Google and its advertising partners therefore do not receive your browsing activity on this site, and Google advertising cookies are not set here. The only analytics provider is Microsoft Clarity, which is described above and loads only after you accept it.
            </p>
          </>
        ) : (
          <>
            <p>
              Pokopia Portal does not currently load Google AdSense, Google Analytics, or other advertising tags from this website&apos;s application code. Advertising remains disabled until an appropriate consent management implementation is configured and verified.
            </p>
            <p>
              If advertising is enabled later, third-party vendors, including Google, may use cookies, web beacons, IP addresses, and other identifiers to serve and measure ads. This policy will be updated to identify the products and providers actually enabled.
            </p>
            <p>
              Google and its advertising partners may use advertising cookies to enable ad serving, frequency capping, aggregated reporting, fraud prevention, and ad personalization where permitted. You can learn more about how Google uses information from sites and apps that use Google services at <a href="https://policies.google.com/technologies/partner-sites">Google's partner sites policy</a>.
            </p>
          </>
        )}

        <h2 style={{ marginTop: '2rem' }}>Ad Personalization and Consent</h2>
        <p>
          Before serving personalized Google ads to users in the European Economic Area, the United Kingdom, or Switzerland, Pokopia Portal will configure a Google-certified consent management platform integrated with the IAB Transparency and Consent Framework. The consent message must allow users to consent, decline, manage choices, and later change or withdraw those choices. No such advertising is currently enabled.
        </p>
        {advertisingEnabled && (
          <p>
            The consent message described above is provided by Google's certified consent management platform and applies to Google tags. It does not extend to the Adsterra advertising tags, because they are not Google products. If you are in the European Economic Area, the United Kingdom, or Switzerland, Adsterra advertising may therefore be served to you without a separate consent signal. We have recorded this gap and plan to revisit it before scaling European traffic.
          </p>
        )}
        <p>
          You can manage or turn off personalized advertising through <a href="https://adssettings.google.com/" rel="noreferrer">Google Ads Settings</a>, browser cookie controls, and industry opt-out tools where available. Disabling cookies may affect analytics, advertising, and some site functionality.
        </p>

        <h2 style={{ marginTop: '2rem' }}>Personal Information and Advertising Services</h2>
        <p>
          We do not intentionally send personally identifiable information, such as email addresses, phone numbers, or precise account identifiers, to advertising services in ad requests. Site URLs, page titles, search queries, and contact form messages should not include sensitive personal information.
        </p>
        <p>
          Pokopia Portal does not collect precise GPS location data and does not use advertising products to build audience lists based on sensitive categories such as health, financial hardship, ethnicity, religion, political affiliation, sexual behavior, or child-directed activity.
        </p>

        <h2 style={{ marginTop: '2rem' }}>Third-Party Services</h2>
        <p>
          We may use third-party services for hosting, analytics, search visibility, and advertising. These services may process limited technical data according to their own policies. We do not sell personal information directly to advertisers.
        </p>

        <h2 style={{ marginTop: '2rem' }}>User-Provided Information</h2>
        <p>
          If you contact us by email or submit community content in the future, we may receive the information you choose to provide, such as your name, email address, message, build details, or feedback. We use that information to respond, moderate submissions, and improve the site.
        </p>

        <h2 style={{ marginTop: '2rem' }}>Data Retention</h2>
        <p>
          We keep site operation and contact information only as long as reasonably needed for the purposes described above, unless a longer period is required for security, legal, or administrative reasons.
        </p>

        <h2 style={{ marginTop: '2rem' }}>Children's Privacy</h2>
        <p>
          Pokopia Portal is intended for a general gaming audience and is not directed specifically to children. We do not knowingly collect personal information from children. If you believe a child has provided personal information, contact us and we will review the request.
        </p>

        <h2 style={{ marginTop: '2rem' }}>Contact</h2>
        <p>
          For privacy questions, contact us at <a href="mailto:hello@pokopia.cloud">hello@pokopia.cloud</a>.
        </p>
      </article>
    </main>
  )
}
