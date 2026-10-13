import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Contact from "@/app/_components/pages/contactUs/contactUs";
import { BASE_URL } from "@/constants/domain";
import { buildPageMetadata } from "@/lib/page-metadata";
import { buildMedicalBusinessNode } from "@/lib/business-schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact.seo" });

  return buildPageMetadata({
    locale,
    path: "/contact-us",
    title: t("title"),
    description: t("description"),
  });
}

const ContactPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "contact.seo" });
  const tSeo = await getTranslations({ locale, namespace: "seo" });
  const pageUrl = `${BASE_URL}/${locale}/contact-us`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#contactpage`,
        url: pageUrl,
        name: t("title"),
        description: t("description"),
        inLanguage: locale,
        isPartOf: { "@id": `${BASE_URL}/#website` },
        about: { "@id": `${BASE_URL}/#business` },
      },
      {
        ...buildMedicalBusinessNode({
          name: tSeo("schemaBusinessName"),
          description: tSeo("schemaBusinessDescription"),
          areas: tSeo.raw("schemaAreas") as string[],
        }),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Contact />
    </>
  );
};

export default ContactPage;
