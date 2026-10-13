import { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { SERVICE_TREE } from "@/constants/services/serviceTreeData";
import ServiceDetail from "@/app/_components/pages/serviceDetail";
import type { LocaleKey } from "@/types/localeProps.interface";
import { BASE_URL } from "@/constants/domain";
import { PERSONAL_INFO } from "@/constants/personalInfo";
import { buildPageMetadata } from "@/lib/page-metadata";

interface PageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

const LOCALES: LocaleKey[] = ["en", "fr", "ar"];

export async function generateStaticParams() {
  const paramsList: { locale: string; slug: string }[] = [];
  const slugs = Object.keys(SERVICE_TREE);

  for (const locale of LOCALES) {
    for (const slug of slugs) {
      paramsList.push({ locale, slug });
    }
  }

  return paramsList;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = SERVICE_TREE[slug];

  if (!item) {
    notFound();
  }

  const loc = locale as LocaleKey;
  const title = item.metaTitle[loc] || item.metaTitle.en;
  const description = item.metaDescription[loc] || item.metaDescription.en;

  return buildPageMetadata({
    locale,
    path: `/services/${slug}`,
    title,
    description,
    imageAlt: title,
  });
}

/**
 * Structured data for the service page.
 *
 * All 26 pages are a `Service`; condition pages add an `about: MedicalCondition`
 * rather than claiming to BE a medical condition. No prices are published, so
 * the Service deliberately carries no `offers`.
 *
 * Deliberately absent: `aggregateRating` and `review`. They would be
 * self-serving for our own business and Google ignores them there.
 */
const buildGraph = (slug: string, loc: LocaleKey) => {
  const item = SERVICE_TREE[slug];
  const title = item.title[loc] || item.title.en;
  const description = item.description[loc] || item.description.en;
  const pageUrl = `${BASE_URL}/${loc}/services/${slug}`;
  const businessId = `${BASE_URL}/#business`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: loc,
      about: { "@id": `${pageUrl}#service` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/${loc}` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${BASE_URL}/${loc}/services`,
        },
        { "@type": "ListItem", position: 3, name: item.shortTitle[loc] || item.shortTitle.en },
      ],
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: title,
      alternateName: item.shortTitle[loc] || item.shortTitle.en,
      description,
      serviceType: "Home nursing",
      provider: { "@id": businessId },
      areaServed: [
        {
          "@type": "City",
          name: "Marrakech",
          containedInPlace: { "@type": "Country", name: "Morocco" },
        },
        ...(item.areas[loc] || item.areas.en).map((area) => ({
          "@type": "Place",
          name: `${area}, Marrakech`,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Marrakech",
            addressCountry: "MA",
          },
        })),
      ],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceType: "Home visit",
        availableLanguage: ["fr", "en", "ar"],
        servicePhone: {
          "@type": "ContactPoint",
          telephone: PERSONAL_INFO.phone,
          contactType: "customer service",
          availableLanguage: ["fr", "en", "ar"],
        },
      },
      ...(item.category === "condition"
        ? { about: { "@type": "MedicalCondition", name: title } }
        : {}),
    },
    {
      "@type": "MedicalBusiness",
      "@id": businessId,
      name: PERSONAL_INFO.name,
      url: PERSONAL_INFO.domain,
      telephone: PERSONAL_INFO.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: PERSONAL_INFO.information.address,
        addressLocality: "Marrakech",
        addressCountry: "MA",
      },
      areaServed: { "@type": "City", name: "Marrakech" },
      medicalSpecialty: "Nursing",
      availableLanguage: ["fr", "en", "ar"],
    },
  ];

  const faqs = item.faqs[loc] || item.faqs.en;
  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
};

export default async function Page({ params }: PageProps) {
  const { locale, slug } = await params;
  const item = SERVICE_TREE[slug];

  if (!item) {
    notFound();
  }

  setRequestLocale(locale);
  const loc = locale as LocaleKey;
  const jsonLd = JSON.stringify(buildGraph(slug, loc)).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <ServiceDetail slug={slug} locale={loc} />
    </>
  );
}
