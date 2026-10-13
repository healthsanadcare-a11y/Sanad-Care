import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BASE_URL } from "@/constants/domain";
import { PERSONAL_INFO } from "@/constants/personalInfo";
import { GOOGLE_PROFILE_URL } from "@/constants/reviews";
import { SERVICE_TREE } from "@/constants/services/serviceTreeData";
import type { LocaleKey } from "@/types/localeProps.interface";
import { buildPageMetadata } from "@/lib/page-metadata";
import { buildMedicalBusinessNode } from "@/lib/business-schema";
import Home from "../../_components/pages/home";

const CATALOG_SLUGS = [
  "home-nursing-marrakech",
  "nurse-at-home-marrakech",
  "post-surgery-care-marrakech",
  "elderly-care-marrakech",
  "post-hospital-follow-up-marrakech",
  "medical-assistance-tourists-marrakech",
  "vitamin-therapy-marrakech",
];

const PROCEDURE_SLUGS = [
  "blood-test-at-home-marrakech",
  "injection-at-home-marrakech",
  "wound-care-marrakech",
  "vitamin-therapy-marrakech",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return buildPageMetadata({
    locale,
    path: "",
    title: t("metaTitle"),
    description: t("metaDescription"),
    ogTitle: t("ogTitle"),
    ogDescription: t("ogDescription"),
    imageAlt: t("ogImageAlt"),
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const loc = locale as LocaleKey;
  const tSeo = await getTranslations({ locale, namespace: "seo" });

  const pageUrl = `${BASE_URL}/${locale}`;
  const businessId = `${BASE_URL}/#business`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}/#webpage`,
        url: pageUrl,
        name: tSeo("metaTitle"),
        description: tSeo("metaDescription"),
        inLanguage: locale,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        about: { "@id": businessId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${BASE_URL}/og-image.jpg`,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: BASE_URL,
        name: "Sanad Care",
        alternateName: "Sanad Care Morocco",
        description: tSeo("schemaWebsiteDescription"),
        publisher: { "@id": `${BASE_URL}/#organization` },
        inLanguage: ["en", "fr", "ar"],
      },
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: "Sanad Care",
        legalName: "Sanad Care SARL",
        url: BASE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${BASE_URL}/#logo`,
          url: `${BASE_URL}/og-image.jpg`,
          width: 1200,
          height: 630,
          caption: "Sanad Care",
        },
        image: `${BASE_URL}/og-image.jpg`,
        description: tSeo("schemaOrganizationDescription"),
        foundingDate: "2026",
        numberOfEmployees: {
          "@type": "QuantitativeValue",
          value: "6",
        },
        knowsLanguage: ["English", "French", "Arabic"],
        sameAs: [
          PERSONAL_INFO.socialMedia.facebook,
          PERSONAL_INFO.socialMedia.instagram,
          PERSONAL_INFO.socialMedia.linkedin,
          PERSONAL_INFO.socialMedia.whatsapp,
          GOOGLE_PROFILE_URL,
        ],
        contactPoint: {
          "@type": "ContactPoint",
          "@id": `${BASE_URL}/#contact`,
          telephone: PERSONAL_INFO.phoneE164,
          contactType: "customer service",
          availableLanguage: ["English", "French", "Arabic"],
          areaServed: "MA",
        },
      },
      {
        ...buildMedicalBusinessNode({
          name: tSeo("schemaBusinessName"),
          description: tSeo("schemaBusinessDescription"),
          alternateNames: tSeo.raw("schemaAlternateNames") as string[],
          areas: tSeo.raw("schemaAreas") as string[],
        }),
        availableService: PROCEDURE_SLUGS.map((slug) => {
          const item = SERVICE_TREE[slug];
          return {
            "@type": slug === "vitamin-therapy-marrakech" ? "MedicalTherapy" : "MedicalProcedure",
            name: item.title[loc] || item.title.en,
            description: item.description[loc] || item.description.en,
          };
        }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: tSeo("schemaOfferCatalogName"),
          itemListElement: CATALOG_SLUGS.map((slug) => {
            const item = SERVICE_TREE[slug];
            return {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item.shortTitle[loc] || item.shortTitle.en,
                description: item.subtitle[loc] || item.subtitle.en,
                url: `${BASE_URL}/${locale}/services/${slug}`,
              },
              areaServed: "Marrakech",
            };
          }),
        },
        potentialAction: {
          "@type": "ReserveAction",
          name: tSeo("schemaBookingActionName"),
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${PERSONAL_INFO.contact.whatsapp}?text=Hello%20Sanad%20Care`,
            actionPlatform: [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform",
            ],
          },
          result: {
            "@type": "Reservation",
            name: tSeo("schemaBookingResultName"),
          },
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Home />
    </>
  );
}
