import type { Metadata } from "next";
import { headers } from "next/headers";
import { DEFAULT_LOCALE, isWfmLocale, WFM_LOCALES, type WfmLocale } from "../lib/i18n";

const siteUrl = "https://www.womenfootballmarket.com";
const routePath = "/players";

const localizedPageCopy: Record<WfmLocale, { title: string; description: string }> = {
  en: { title: "Players", description: "Explore women’s football players by position, nationality, competition, performance, contracts, salaries and market value." },
  es: { title: "Jugadoras", description: "Explora a las jugadoras de fútbol femenino por posición, nacionalidad, competición, rendimiento, contratos, salarios y valor de mercado." },
  pt: { title: "Jogadoras", description: "Explore jogadoras de futebol feminino por posição, nacionalidade, competição, desempenho, contratos, salários e valor de mercado." },
  fr: { title: "Joueuses", description: "Explorez les joueuses de football féminin par poste, nationalité, compétition, performances, contrats, salaires et valeur marchande." },
  de: { title: "Spielerinnen", description: "Entdecke Spielerinnen im Frauenfußball nach Position, Nationalität, Wettbewerb, Leistung, Verträgen, Gehältern und Marktwert." },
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
