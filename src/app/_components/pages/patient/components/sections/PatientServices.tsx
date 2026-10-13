import { Flex, Heading, Paper, Separator, Text } from "@pillar-ui/core";
import { CircleCheck, HeartBeat, HeartMonitor, Shield, Stethoscope } from "@pillar-ui/icons";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import PatientSection from "../section";

const CATEGORY_ICONS = {
  comfort: HeartBeat,
  medical: Stethoscope,
  recovery: HeartMonitor,
  peace: Shield,
} as const;

const PatientServices = () => {
  const t = useTranslations("patient.page.services");
  const categories = ["comfort", "medical", "recovery", "peace"] as const;

  return (
    <PatientSection
      id="patient-services"
      title={t("title")}
      lead={t("subtitle")}
      gridAs="ul"
      cols={{ default: "1fr", md: "1fr 1fr" }}
    >
      {categories.map((key, index) => {
        const Icon = CATEGORY_ICONS[key];
        return (
          <li key={key}>
            <Reveal variant="item" index={index}>
              <Paper flow="4" border p="5" corner="3" background="B1" className="patient-card">
                <Flex items="center" gap="3">
                  <span className="patient-icon-chip" aria-hidden="true">
                    <Icon width={22} stroke="currentColor" strokeWidth={1.6} />
                  </span>
                  <Heading as="h3" size="4" weight="5">
                    {t(`categories.${key}.title`)}
                  </Heading>
                </Flex>
                <Separator />
                <Paper as="ul" flow="3">
                  {(t.raw(`categories.${key}.items`) as string[]).map((item) => (
                    <Flex as="li" gap="3" items="start" key={item}>
                      <span className="patient-check" aria-hidden="true">
                        <CircleCheck width={18} stroke="currentColor" strokeWidth={1.8} />
                      </span>
                      <Text size="4" color="b" low>
                        {item}
                      </Text>
                    </Flex>
                  ))}
                </Paper>
              </Paper>
            </Reveal>
          </li>
        );
      })}
    </PatientSection>
  );
};

export default PatientServices;
