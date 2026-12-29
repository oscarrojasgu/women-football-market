import type { Metadata } from "next";
import { headers } from "next/headers";
import { DEFAULT_LOCALE, isWfmLocale, WFM_LOCALES, type WfmLocale } from "../lib/i18n";

const siteUrl = "https://www.womenfootballmarket.com";
const routePath = "/transfers";

const localizedPageCopy: Record<WfmLocale, { title: string; description: string }> = {
  en: { title: "Transfers", description: "Explore women’s football transfers, player movement, clubs, dates, fees and transfer intelligence." },
  es: { title: "Traspasos", description: "Explora los traspasos del fútbol femenino, movimientos de jugadoras, clubes, fechas, tarifas e información del mercado." },
  pt: { title: "Transferências", description: "Explore transferências no futebol feminino, movimentações de jogadoras, clubes, datas, taxas e inteligência de mercado." },
  fr: { title: "Transferts", description: "Explorez les transferts du football féminin, les mouvements de joueuses, les clubs, les dates, les indemnités et les données du marché." },
  de: { title: "Transfers", description: "Entdecke Transfers im Frauenfußball, Spielerinnenwechsel, Vereine, Daten, Ablösen und Marktinformationen." },
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const requestLocale = requestHeaders.get("x-wfm-locale");
  const locale: WfmLocale = isWfmLocale(requestLocale) ? requestLocale : DEFAULT_LOCALE;
  const localizedPaths = Object.fromEntries(
    WFM_LOCALES.map((language) => [
      language,
      `${siteUrl}${language === "en" ? "" : `/${language}`}${routePath}`,
    ])
  );
  const canonical = localizedPaths[locale];

  return {
    title: localizedPageCopy[locale].title,
    description: localizedPageCopy[locale].description,
    alternates: { canonical, languages: localizedPaths },
    openGraph: {
      title: localizedPageCopy[locale].title,
      description: localizedPageCopy[locale].description,
      url: canonical,
    },
  };
}

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
