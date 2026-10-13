import { Chips, Paper, Text } from "@pillar-ui/core";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import { RevealImage } from "@/app/_components/reveal/image";
import PatientSection from "../section";

const Philosophy = () => {
  const t = useTranslations("patient.page.philosophy");

  return (
    <PatientSection id="patient-philosophy" title={t("title")}>
      <Reveal variant="item" className="patient-philosophy">
        <div className="patient-media">
          <Paper className="patient-media__frame" corner="5" border>
            <RevealImage src="/sick.png" alt="" width={240} height={240} />
          </Paper>
        </div>
        <div className="patient-philosophy__copy">
          <Chips color="p" size="4">
            {t("subtitle")}
          </Chips>
          <Text size="5" color="b" low>
            {t("description")}
          </Text>
          <Text as="p" size="5" weight="6" color="p">
            {t("cta")}
          </Text>
        </div>
      </Reveal>
    </PatientSection>
  );
};

export default Philosophy;
