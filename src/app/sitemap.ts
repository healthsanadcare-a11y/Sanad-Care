import type { MetadataRoute } from "next";
import { BASE_URL } from "@/constants/domain";
import { LOCALES } from "@/constants/locale";
import { SERVICE_TREE } from "@/constants/services/serviceTreeData";

const STATIC_ROUTES = [
  "",
  "/contact-us",
  "/family",
  "/faq",
  "/patient",
  "/privacy",
  "/services",
  "/tourism",
  "/venipuncture",
  "/why-us",
];

/** The care request form has a localized path per locale. */
const REQUEST_PATHS: Record<string, string> = {
  en: "/request",
  fr: "/demande",
  ar: "/demande",
};

const alternatesFor = (path: string) => ({
  languages: {
    en: `${BASE_URL}/en${path}`,
    "fr-MA": `${BASE_URL}/fr${path}`,
    "ar-MA": `${BASE_URL}/ar${path}`,
    "x-default": `${BASE_URL}/fr${path}`,
  },
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const staticEntries = STATIC_ROUTES.flatMap((route) => {
    return LOCALES.map((locale) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
      alternates: alternatesFor(route),
    }));
  });

  const serviceEntries = Object.values(SERVICE_TREE).flatMap((item) =>
    LOCALES.map((locale) => ({
      url: `${BASE_URL}/${locale}/services/${item.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: item.category === "pillar" ? 0.9 : 0.7,
      alternates: alternatesFor(`/services/${item.slug}`),
    })),
  );

  const requestEntries = LOCALES.map((locale) => ({
    url: `${BASE_URL}/${locale}${REQUEST_PATHS[locale]}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `${BASE_URL}/en${REQUEST_PATHS.en}`,
        "fr-MA": `${BASE_URL}/fr${REQUEST_PATHS.fr}`,
        "ar-MA": `${BASE_URL}/ar${REQUEST_PATHS.ar}`,
        "x-default": `${BASE_URL}/fr${REQUEST_PATHS.fr}`,
      },
    },
  }));

  return [...staticEntries, ...serviceEntries, ...requestEntries];
}
