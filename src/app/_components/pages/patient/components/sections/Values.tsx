import { Text } from "@pillar-ui/core";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import PatientSection from "../section";

const Values = () => {
  const t = useTranslations("patient.page.values");

  return (
    <PatientSection id="patient-values" title={t("title")} titleSize="9" variant="statement">
      <Reveal variant="item" className="patient-statement__body">
        <Text size="5" weight="3" color="b" low>
          {t("description")}
        </Text>
      </Reveal>
      <Reveal variant="item" index={1} className="patient-values__cta">
        <span className="patient-values__rule" aria-hidden="true" />
        <Text as="p" size="5" weight="6" color="p">
          {t("cta")}
        </Text>
      </Reveal>
    </PatientSection>
  );
};

export default Values;
