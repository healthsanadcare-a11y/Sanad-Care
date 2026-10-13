import { Button, Flex, Text } from "@pillar-ui/core";
import { useTranslations } from "next-intl";
import { Reveal } from "@/app/_components/reveal";
import { PERSONAL_INFO } from "@/constants/personalInfo";
import { Link } from "@/i18n/navigation";
import PatientSection from "../section";

const ClosingCta = () => {
  const t = useTranslations("patient.page.cta");
  const tCta = useTranslations("home.howItWorks.cta");

  return (
    <PatientSection
      id="patient-closing"
      title={t("title")}
      lead={t("description")}
      titleSize="9"
      variant="closing"
    >
      <Reveal variant="item" className="patient-statement__cta">
        <Flex direction="col" items="center" gap="3">
          <Flex gap="4" wrap justify="center">
            <Button as={Link} href="/contact-us" size="4">
              {t("button")}
            </Button>
            <Button as="a" href={PERSONAL_INFO.contact.phone} variant="soft" size="4" dir="ltr">
              {tCta("secondary")}
            </Button>
          </Flex>
          <Text size="2" color="b" low>
            {tCta("reassurance")}
          </Text>
        </Flex>
      </Reveal>
    </PatientSection>
  );
};

export default ClosingCta;
