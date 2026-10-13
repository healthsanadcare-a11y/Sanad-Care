import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import FAQ from "@/app/_components/pages/faq";
import { FAQ as FAQ_DATA } from "@/app/_components/pages/faq/components/faq.data";
import { BASE_URL } from "@/constants/domain";
import { buildPageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq.seo" });

  return buildPageMetadata({
    locale,
    path: "/faq",
    title: t("title"),
    description: t("description"),
  });
}

const page = async ({ params }: PageProps<"/[locale]/faq">) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "faq" });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BASE_URL}/${locale}/faq#faq`,
    inLanguage: locale,
    mainEntity: FAQ_DATA.flatMap(([, items]) =>
      items.map(({ question, answer }) => ({
        "@type": "Question",
        name: t(question),
        acceptedAnswer: {
          "@type": "Answer",
          text: t(answer),
        },
      })),
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <FAQ />
    </>
  );
};

export default page;
