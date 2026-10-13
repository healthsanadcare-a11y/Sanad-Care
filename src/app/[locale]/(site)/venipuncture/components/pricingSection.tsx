// app/[locale]/venipuncture/components/pricingSection.tsx
"use client";

import { useGSAP } from "@gsap/react";
import { Button, Flex, Grid, Heading, Paper, Text } from "@pillar-ui/core";
import { Check } from "@pillar-ui/icons";
import gsap from "gsap";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";

const PricingSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("venipuncture");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pricing-heading", {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 20%",
            toggleActions: "play none none reverse",
          },
        });
        gsap.from(".pricing-card", {
          y: 50,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".pricing-grid",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const SERVICES = [
    "pricing.services.simple",
    "pricing.services.complete",
    "pricing.services.sport",
    "pricing.services.prenatal",
  ];

  return (
    <Paper ref={sectionRef} as="section" flow="8" className="section">
      <Flex items="center" gap="2" direction="col">
        <Heading as="h2" size="6" weight="5" className="pricing-heading">
          {t("pricing.heading")}
        </Heading>
        <Text size="3" color="b" low align="center">
          {t("pricing.description")}
        </Text>
      </Flex>

      <Grid cols={{ default: "1fr", md: "1fr 1fr" }} gap="6" className="pricing-grid">
        <Paper flow="4" p="5" corner="3" border className="pricing-card">
          <Heading as="h3" size="5">
            {t("pricing.tableHeading")}
          </Heading>
          <Flex direction="col" gap="3">
            {SERVICES.map((key) => (
              <Flex
                key={key}
                justify="between"
                items="center"
                as={Paper}
                p="3"
                corner="2"
                style={{ background: "var(--B2)" }}
              >
                <Text weight="5">{t(key)}</Text>
              </Flex>
            ))}
          </Flex>
          <Text size="2" color="b" low>
            {t("pricing.note")}
          </Text>
        </Paper>

        <Paper
          flow="4"
          p="5"
          corner="3"
          border
          className="pricing-card"
          style={{ background: "var(--P2)" }}
        >
          <Heading as="h3" size="5" color="p">
            {t("pricing.includesHeading")}
          </Heading>
          <Flex direction="col" gap="3">
            {[
              "pricing.includes.travel",
              "pricing.includes.equipment",
              "pricing.includes.results",
              "pricing.includes.languages",
              "pricing.includes.hotel",
            ].map((key) => (
              <Flex key={key} gap="2" items="center">
                <Check width={20} stroke="var(--P9)" />
                <Text size="3">{t(key)}</Text>
              </Flex>
            ))}
          </Flex>
          <Button as={Link} href="/contact-us" size="5" color="p" className="nationwide-cta">
            {t("pricing.cta")}
          </Button>
        </Paper>
      </Grid>

      <Text size="2" color="b" low align="center">
        {t("pricing.disclaimer")}
      </Text>
    </Paper>
  );
};

export default PricingSection;
