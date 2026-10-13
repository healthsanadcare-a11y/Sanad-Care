import { Paper, Separator, Text } from "@pillar-ui/core";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import PatientSection from "../section";

const HolisticDifference = () => {
  const t = useTranslations("patient.page.difference");
  const list = t.raw("list") as Array<{ not: string; but: string }>;

  return (
    <PatientSection
      id="patient-difference"
      title={t("title")}
      gridAs="ul"
      cols={{ default: "1fr", md: "1fr 1fr", lg: "1fr 1fr 1fr" }}
    >
      {list.map((item, index) => (
        <li key={item.not}>
          <Reveal variant="item" index={index}>
            <Paper flow="4" border p="5" corner="3" background="B1" className="patient-card">
              <Text size="4" color="d" weight="5" low>
                {item.not}
              </Text>
              <Separator />
              <Text size="4" color="su" weight="5">
                {item.but}
              </Text>
            </Paper>
          </Reveal>
        </li>
      ))}
    </PatientSection>
  );
};

export default HolisticDifference;
