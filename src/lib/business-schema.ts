import { BASE_URL } from "@/constants/domain";
import { PERSONAL_INFO } from "@/constants/personalInfo";
import { GOOGLE_GEO, GOOGLE_PROFILE_URL } from "@/constants/reviews";

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export interface BusinessSchemaInput {
  name: string;
  description: string;
  alternateNames?: string[];
  areas?: string[];
}

/**
 * The site-wide MedicalBusiness node.
 *
 * Every page that emits it uses the same `@id` and the same core fields, so
 * Google merges one consistent entity instead of several conflicting ones.
 * Callers add page-specific extras (service catalog, booking actions) on top.
 */
export const buildMedicalBusinessNode = ({
  name,
  description,
  alternateNames,
  areas,
}: BusinessSchemaInput) => ({
  "@type": "MedicalBusiness",
  "@id": `${BASE_URL}/#business`,
  name,
  ...(alternateNames ? { alternateName: alternateNames } : {}),
  image: [`${BASE_URL}/og-image.jpg`, `${BASE_URL}/images/hero/hero-care-portrait-9x16.avif`],
  description,
  url: BASE_URL,
  telephone: PERSONAL_INFO.phoneE164,
  email: PERSONAL_INFO.email,
  paymentAccepted: ["Cash", "Bank Transfer"],
  isAcceptingNewPatients: true,
  sameAs: [GOOGLE_PROFILE_URL],
  medicalSpecialty: "Nursing",
  address: {
    "@type": "PostalAddress",
    "@id": `${BASE_URL}/#address`,
    streetAddress: PERSONAL_INFO.information.address,
    addressLocality: "Marrakech",
    addressRegion: "Marrakech-Safi",
    postalCode: "40000",
    addressCountry: "MA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: GOOGLE_GEO.latitude,
    longitude: GOOGLE_GEO.longitude,
  },
  hasMap: GOOGLE_PROFILE_URL,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS,
      opens: "00:00",
      closes: "23:59",
    },
  ],
  areaServed: [
    {
      "@type": "City",
      name: "Marrakech",
      containedInPlace: {
        "@type": "Country",
        name: "Morocco",
      },
    },
    ...(areas ?? []).map((area) => ({ "@type": "Place", name: area })),
  ],
});
