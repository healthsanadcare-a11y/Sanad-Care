import { Envelop, Home, News, UserCircle } from "@pillar-ui/icons";
import { useLocale, useTranslations } from "next-intl";

export const IV_PAGE_HREF = "/services/vitamin-therapy-marrakech";

/** Main navigation: shown in the footer, and in the header minus Sanad Care IV. */
export const useMenuLinks = () => {
  const t = useTranslations("nav");

  return [
    { href: "/", label: t("home"), icon: <Home width="20" strokeWidth="1.5" /> },
    { href: "/services", label: t("services"), icon: <UserCircle width="20" strokeWidth="1.5" /> },
    {
      href: IV_PAGE_HREF,
      label: t("iv"),
      icon: <UserCircle width="20" strokeWidth="1.5" />,
    },
    { href: "/why-us", label: t("why-us"), icon: <UserCircle width="20" strokeWidth="1.5" /> },
    { href: "/patient", label: t("patient"), icon: <News width="20" strokeWidth="1.5" /> },
    { href: "/family", label: t("family"), icon: <Envelop width="20" strokeWidth="1.5" /> },
    { href: "/tourism", label: t("tourism"), icon: <Envelop width="20" strokeWidth="1.5" /> },
    { href: "/contact-us", label: t("contact"), icon: <Envelop width="20" strokeWidth="1.5" /> },
  ];
};

export const useHeaderLinks = () => {
  const links = useMenuLinks();
  return links.filter(({ href }) => href !== IV_PAGE_HREF);
};

/** Forms column in the footer: care request + healthcare document + FAQ. */
export const useFormLinks = () => {
  const t = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const locale = useLocale();
  const requestHref = locale === "en" ? "/request" : "/demande";

  return [
    { href: requestHref, label: t("request") },
    { href: "/document", label: t("document") },
    { href: "/faq", label: tFooter("links.faq") },
  ];
};
