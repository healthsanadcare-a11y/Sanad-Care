import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const SCRIPT_SRC = [
  "'self'",
  "'unsafe-inline'",
  "https://challenges.cloudflare.com",
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
];

if (process.env.NODE_ENV === "development") {
  SCRIPT_SRC.push("'unsafe-eval'");
}

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src ${SCRIPT_SRC.join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  "frame-src https://challenges.cloudflare.com",
  "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/:locale(en|fr|ar)/contact",
        destination: "/:locale/contact-us",
        permanent: true,
      },
      {
        source: "/:locale(en|fr|ar)/venipuncture",
        destination: "/:locale/services/blood-test-at-home-marrakech",
        permanent: true,
      },
      {
        source: "/:locale(en|fr|ar)/services/hospitalization-at-home-marrakech",
        destination: "/:locale/services/post-hospital-follow-up-marrakech",
        permanent: true,
      },
      {
        source: "/:locale(en|fr|ar)/services/iv-therapy-marrakech",
        destination: "/:locale/services/vitamin-therapy-marrakech",
        permanent: true,
      },
      {
        source: "/en/demande",
        destination: "/en/request",
        permanent: true,
      },
      {
        source: "/fr/request",
        destination: "/fr/demande",
        permanent: true,
      },
      {
        source: "/ar/request",
        destination: "/ar/demande",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
