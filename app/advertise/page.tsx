'use client'

import Link from 'next/link'
import { useWfmT } from '../lib/use-wfm-t'

const OPPORTUNITIES = [
  { title: 'Founding Partner', description: 'A limited introductory partnership with agreed visibility across selected public areas of WFM.' },
  { title: 'Section Sponsor', description: 'Associate your brand with a relevant WFM area such as Players, Clubs, Competitions, Transfers, or Scouting.' },
  { title: 'Campaign Placement', description: 'A fixed-term, clearly labeled placement on selected public pages.' },
  { title: 'Sponsored Feature', description: 'An advertiser-funded feature or interview, clearly disclosed and reviewed for accuracy.' }
]

export default function AdvertisePage() {
  const t = useWfmT()

  return (
    <main className="account-page">
      <section className="account-card" style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div className="eyebrow">WFM PARTNERSHIPS</div>
        <h1>{t('Advertise with WFM')}</h1>
        <h2 style={{ marginTop: 8 }}>{t("Partner with the women's football ecosystem")}</h2>
        <p className="account-muted" style={{ fontSize: 16, lineHeight: 1.7, maxWidth: 780 }}>
          {t('Women’s Football Market is building an independent platform for discovering and researching women’s football.')}
        </p>
        <p style={{ lineHeight: 1.7, maxWidth: 780 }}>
          {t("We are opening conversations with a small group of relevant brands and organizations interested in supporting the growth of the women's game.")}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 14, marginTop: 28 }}>
          {OPPORTUNITIES.map((item) => (
            <article key={item.title} style={{ border: '1px solid #ddd', borderRadius: 12, padding: 18 }}>
              <h3 style={{ marginTop: 0 }}>{t(item.title)}</h3>
              <p style={{ lineHeight: 1.6, marginBottom: 0 }}>{t(item.description)}</p>
            </article>
          ))}
        </div>

        <section style={{ marginTop: 30, padding: 20, borderRadius: 12, background: '#f7f7f7' }}>
          <h2 style={{ marginTop: 0 }}>{t('How WFM handles sponsorship')}</h2>
          <p style={{ lineHeight: 1.7 }}>{t('Paid placements and sponsored features are clearly identified. Sponsors do not influence player records, salary information, transfers, market values, rankings, or independent data decisions.')}</p>
          <p style={{ lineHeight: 1.7, marginBottom: 0 }}>{t('Audience metrics are being verified. We do not currently promise traffic, impressions, clicks, or conversions.')}</p>
        </section>

        <section style={{ marginTop: 30 }}>
          <h2>{t('Discuss an advertising or sponsorship opportunity')}</h2>
          <p className="account-muted">{t('Tell us about your organization and the type of partnership you have in mind.')}</p>
          <Link href="/contact?topic=advertising" className="primary" style={{ display: 'inline-flex', marginTop: 10, textDecoration: 'none' }}>
            {t('Contact WFM')}
          </Link>
          <p className="account-muted" style={{ fontSize: 12, marginTop: 12 }}>{t("Advertising inquiries are routed to WFM's existing commercial contact workflow.")}</p>
        </section>
      </section>
    </main>
  )
}
