import { Paper, Text } from "@pillar-ui/core";
import { Quotes } from "@pillar-ui/icons";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import PatientSection from "../section";

const Struggle = () => {
  const t = useTranslations("patient.page.struggle");
  const points = t.raw("points") as string[];

  return (
    <PatientSection
      id="patient-struggle"
      title={t("title")}
      lead={t("description")}
      gridAs="ul"
      cols={{ default: "1fr", md: "1fr 1fr" }}
    >
      {points.map((point, index) => (
        <li key={point}>
          <Reveal variant="item" index={index}>
            <Paper
              flow="4"
              border
              p="5"
              corner="3"
              background="B1"
              className="patient-card patient-quote"
            >
              <span className="patient-quote__mark" aria-hidden="true">
                <Quotes width={24} stroke="currentColor" strokeWidth={1.5} />
              </span>
              <Text as="blockquote" size="5" fontStyle="italic">
                {point}
              </Text>
            </Paper>
          </Reveal>
        </li>
      ))}
      <li className="patient-affirm">
        <Reveal variant="item" index={points.length}>
          <Paper flow="3" border p="5" corner="3" className="patient-affirm__card">
            <Text as="p" size="5" weight="5" className="patient-affirm__text">
              {t("affirmation")}
            </Text>
          </Paper>
        </Reveal>
      </li>
    </PatientSection>
  );
};

export default Struggle;
