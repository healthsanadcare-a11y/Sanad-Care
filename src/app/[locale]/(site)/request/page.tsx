import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import RequestForm from "@/app/_components/pages/request";
import { buildRequestMetadata } from "@/app/_components/pages/request/meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildRequestMetadata(locale);
}

export default async function RequestPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="section Sf-6">
      <RequestForm />
    </div>
  );
}
