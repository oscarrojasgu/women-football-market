import type { Metadata } from "next";
import { headers } from "next/headers";
import { DEFAULT_LOCALE, isWfmLocale, WFM_LOCALES, type WfmLocale } from "../lib/i18n";

const siteUrl = "https://www.womenfootballmarket.com";
const routePath = "/contracts";

const localizedPageCopy: Record<WfmLocale, { title: string; description: string }> = {
  en: { title: "Contracts", description: "Explore women’s football contract records, contract status, dates, clubs and salary intelligence." },
  es: { title: "Contratos", description: "Consulta contratos del fútbol femenino, estados contractuales, fechas, clubes e información salarial." },
  pt: { title: "Contratos", description: "Consulte registros de contratos do futebol feminino, situação contratual, datas, clubes e informações salariais." },
  fr: { title: "Contrats", description: "Consultez les contrats du football féminin, leur statut, les dates, les clubs et les données salariales." },
  de: { title: "Verträge", description: "Durchsuche Vertragsdaten im Frauenfußball mit Vertragsstatus, Laufzeiten, Vereinen und Gehaltsinformationen." },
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
