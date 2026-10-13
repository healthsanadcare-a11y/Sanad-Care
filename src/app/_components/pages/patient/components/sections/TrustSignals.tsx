import { Flex, Paper, Text } from "@pillar-ui/core";
import { CircleCheck } from "@pillar-ui/icons";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import PatientSection from "../section";

const TrustSignals = () => {
  const t = useTranslations("patient.page.trust");
  const signals = t.raw("signals") as string[];

  return (
    <PatientSection
      id="patient-trust"
      title={t("title")}
      gridAs="ul"
      cols={{ default: "1fr", sm: "1fr 1fr", lg: "repeat(3, minmax(0, 1fr))" }}
    >
      {signals.map((signal, index) => (
        <li key={signal}>
          <Reveal variant="item" index={index}>
            <Paper
              as={Flex}
              items="start"
              gap="3"
              border
              p="5"
              corner="3"
              background="B1"
              className="patient-card"
            >
              <span className="patient-check" aria-hidden="true">
                <CircleCheck width={20} stroke="currentColor" strokeWidth={1.8} />
              </span>
              <Text size="4" weight="5">
                {signal}
              </Text>
            </Paper>
          </Reveal>
        </li>
      ))}
    </PatientSection>
  );
};

export default TrustSignals;
