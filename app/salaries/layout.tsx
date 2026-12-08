import type { Metadata } from "next";
import { headers } from "next/headers";
import { DEFAULT_LOCALE, isWfmLocale, WFM_LOCALES, type WfmLocale } from "../lib/i18n";

const siteUrl = "https://www.womenfootballmarket.com";
const routePath = "/salaries";

const localizedPageCopy: Record<WfmLocale, { title: string; description: string }> = {
  en: { title: "Salaries", description: "Explore women’s football salary records and compensation intelligence across clubs and players." },
  es: { title: "Salarios", description: "Consulta registros salariales e información sobre remuneraciones de clubes y jugadoras de fútbol femenino." },
  pt: { title: "Salários", description: "Explore registros salariais e informações sobre remuneração de clubes e jogadoras do futebol feminino." },
  fr: { title: "Salaires", description: "Consultez les salaires et les données de rémunération des clubs et des joueuses de football féminin." },
  de: { title: "Gehälter", description: "Durchsuche Gehaltsdaten und Vergütungsinformationen von Vereinen und Spielerinnen im Frauenfußball." },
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
