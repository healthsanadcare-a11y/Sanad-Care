import { Heading, Paper, Text } from "@pillar-ui/core";
import { MoonStar, Star, SunHigh, Sunrise } from "@pillar-ui/icons";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import PatientSection from "../section";

const PERIODS = [
  { key: "morning", Icon: Sunrise },
  { key: "afternoon", Icon: SunHigh },
  { key: "evening", Icon: MoonStar },
  { key: "night", Icon: Star },
] as const;

const DayInLife = () => {
  const t = useTranslations("patient.page.dayInLife");

  return (
    <PatientSection
      id="patient-day"
      title={t("title")}
      gridAs="ol"
      cols={{ default: "1fr", lg: "repeat(4, minmax(0, 1fr))" }}
    >
      {PERIODS.map(({ key, Icon }, index) => (
        <li key={key}>
          <Reveal variant="item" index={index} className="patient-step">
            <span className="patient-step__num" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <Paper flow="4" border p="5" corner="3" background="B1" className="patient-card">
              <span className="patient-icon-chip" aria-hidden="true">
                <Icon width={22} stroke="currentColor" strokeWidth={1.6} />
              </span>
              <Heading as="h3" size="4" weight="5">
                {t(`periods.${key}.title`)}
              </Heading>
              <Text size="4" color="b" low>
                {t(`periods.${key}.description`)}
              </Text>
            </Paper>
          </Reveal>
        </li>
      ))}
    </PatientSection>
  );
};

export default DayInLife;
