import './globals.css'
import './mobile-tables.css'
import './mobile-layout-fixes.css'
import './mobile-scroll-fixes.css'
import './phase2-mobile.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { headers } from 'next/headers'
import { isWfmLocale, DEFAULT_LOCALE, WFM_LOCALES, type WfmLocale } from './lib/i18n'
import Header from './components/Header'
import MobileNav from './components/MobileNav'
import PlayerActions from './components/PlayerActions'
import AdSlot from './components/AdSlot'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import GoogleAnalytics from './components/GoogleAnalytics'
import AnalyticsConsent from './components/AnalyticsConsent'
import VisitorTracker from './components/VisitorTracker'
import Footer from './components/Footer'

const siteUrl = 'https://www.womenfootballmarket.com'

const localizedSiteCopy: Record<WfmLocale, { description: string }> = {
  en: { description: 'Women’s football player, club, contract, salary, transfer and market-value data with scouting intelligence.' },
  es: { description: 'Datos de jugadoras, clubes, contratos, salarios, traspasos y valores de mercado del fútbol femenino, con inteligencia de scouting.' },
  pt: { description: 'Dados de jogadoras, clubes, contratos, salários, transferências e valores de mercado do futebol feminino, com inteligência de observação.' },
  fr: { description: 'Données sur les joueuses, les clubs, les contrats, les salaires, les transferts et les valeurs marchandes du football féminin, avec des outils de recrutement.' },
  de: { description: 'Daten zu Spielerinnen, Vereinen, Verträgen, Gehältern, Transfers und Marktwerten im Frauenfußball – mit Scouting-Analysen.' },
}

const wfmStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Women’s Football Market",
  url: siteUrl,
  description: localizedSiteCopy.en.description,
  sameAs: [],
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers()
  const requestLocale = requestHeaders.get('x-wfm-locale')
  const locale: WfmLocale = isWfmLocale(requestLocale) ? requestLocale : DEFAULT_LOCALE
  const localePrefix = locale === 'en' ? '' : `/${locale}`
  const canonical = `${siteUrl}${localePrefix || ''}`
  const description = localizedSiteCopy[locale].description
  const languages = Object.fromEntries(
    WFM_LOCALES.map((language) => [
      language,
      `${siteUrl}${language === 'en' ? '' : `/${language}`}`,
    ])
  )

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: 'Women’s Football Market',
      template: '%s | Women’s Football Market',
    },
    description,
    openGraph: {
      type: 'website',
      siteName: 'Women’s Football Market',
      title: 'Women’s Football Market',
      description,
      url: canonical,
    },
    alternates: { canonical, languages },
    twitter: {
      card: 'summary',
      title: 'Women’s Football Market',
      description,
    },
    robots: { index: true, follow: true },
  }
}

export default async function RootLayout({children}:{children:ReactNode}) {
  const requestHeaders = await headers()
  const requestLocale = requestHeaders.get('x-wfm-locale')
  const locale = isWfmLocale(requestLocale) ? requestLocale : DEFAULT_LOCALE

  return (
    <html lang={locale}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(wfmStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <MobileNav />
        <AdSlot placement="top" />
        {children}
        <Footer />
        <PlayerActions />
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
        <VisitorTracker />
        <AnalyticsConsent />
      </body>
    </html>
  )
}
