import { Button, Flex, Heading, Paper, Text } from "@pillar-ui/core";
import { CircleCheck, PhoneCall, Whatsapp } from "@pillar-ui/icons";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import { RevealImage } from "@/app/_components/reveal/image";
import { PERSONAL_INFO } from "@/constants/personalInfo";

const CLOSING_IMAGE =
  "/images/elder-care/caregiver-walking-senior-riad-pool-marrakech-sanadcare.avif";

/**
 * Closing band at the end of the homepage, right before the footer. Kept
 * deliberately compact: one short headline, a small eyebrow label, three
 * trust indicators and two actions — WhatsApp is the primary contact.
 */
export function ClosingCta() {
  const t = useTranslations("home");
  const tHero = useTranslations("hero");
  const trust = (t.raw("emergencyCta.trust") as string[] | undefined) ?? [];

  return (
    <section className="section home-closing" aria-labelledby="closing-cta-title">
      <Reveal>
        <Paper className="l_box home-closing__band" flow="6">
          <div className="home-closing__grid">
            <div className="home-closing__content">
              <Text as="p" className="home-closing__eyebrow">
                {t("emergencyCta.eyebrow")}
              </Text>

              <Heading
                as="h2"
                size="5"
                weight="6"
                className="home-closing__title"
                id="closing-cta-title"
              >
                {t("emergencyCta.titleLead")}{" "}
                <span className="home-closing__accent">{t("emergencyCta.titleAccent")}</span>
              </Heading>

              <Text as="p" size="6" weight="3" color="b" low className="home-closing__lead">
                {t("emergencyCta.description")}
              </Text>

              <ul className="home-closing__trust">
                {trust.map((item) => (
                  <li className="home-closing__trust-item" key={item}>
                    <CircleCheck width={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Flex wrap gap="3">
                <Button
                  as="a"
                  href={PERSONAL_INFO.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="4"
                  color="p"
                  icon={<Whatsapp width={17} />}
                >
                  {t("emergencyCta.primaryCta")}
                </Button>
                <Button
                  as="a"
                  href={PERSONAL_INFO.contact.phone}
                  variant="outline"
                  color="b"
                  size="4"
                  icon={<PhoneCall width={16} />}
                >
                  {t("emergencyCta.secondaryCta")}
                </Button>
              </Flex>
            </div>

            <div className="home-closing__media">
              <RevealImage
                src={CLOSING_IMAGE}
                alt={t("emergencyCta.imageAlt")}
                className="home-closing__photo"
              />
              <div className="home-care-badge">
                <span className="home-care-badge__icon" aria-hidden="true">
                  <span className="home-seo__status-dot" />
                </span>
                <span className="home-care-badge__text home-seo__live-body">
                  <span className="home-seo__live-title">{t("emergencyCta.status")}</span>
                  <span className="home-seo__live-meta">{tHero("availabilityMeta")}</span>
                </span>
              </div>
            </div>
          </div>
        </Paper>
      </Reveal>
    </section>
  );
}

export default ClosingCta;
