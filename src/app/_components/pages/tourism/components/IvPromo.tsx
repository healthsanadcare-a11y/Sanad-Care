import { Button, Chips, Flex, Heading, Paper, Text } from "@pillar-ui/core";
import { Droplet } from "@pillar-ui/icons";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** Compact block on the tourism page linking to the Sanad Care IV page. */
const IvPromo = () => {
  const t = useTranslations("home.iv");

  return (
    <Paper as="section" flow="3" className="tourism-container tourism-iv-promo">
      <Flex justify="between" items="center" gap="4" wrap>
        <Paper flow="1">
          <Chips color="p" size="4">
            {t("eyebrow")}
          </Chips>
          <Heading as="h2" size="5" weight="6">
            {t("title")}
          </Heading>
          <Text as="p" color="b" low size="3">
            {t("body1")}
          </Text>
        </Paper>
        <Button
          as={Link}
          href="/services/vitamin-therapy-marrakech"
          variant="soft"
          icon={<Droplet width={17} />}
        >
          {t("cta")}
        </Button>
      </Flex>
    </Paper>
  );
};

export default IvPromo;
