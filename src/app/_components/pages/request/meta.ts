import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BASE_URL } from "@/constants/domain";

/** The care request form has a localized path per locale. */
export const REQUEST_PATHS: Record<string, string> = {
  en: "/request",
  fr: "/demande",
  ar: "/demande",
};

export async function buildRequestMetadata(locale: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "request" });
  const path = REQUEST_PATHS[locale] ?? REQUEST_PATHS.en;
  const canonical = `${BASE_URL}/${locale}${path}`;
  const title = t("seo.title");
  const description = t("seo.description");

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${BASE_URL}/en${REQUEST_PATHS.en}`,
        "fr-MA": `${BASE_URL}/fr${REQUEST_PATHS.fr}`,
        "ar-MA": `${BASE_URL}/ar${REQUEST_PATHS.ar}`,
        "x-default": `${BASE_URL}/fr${REQUEST_PATHS.fr}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Sanad Care",
      type: "website",
      locale: locale === "fr" ? "fr_MA" : locale === "ar" ? "ar_MA" : "en",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"],
    },
  };
}
