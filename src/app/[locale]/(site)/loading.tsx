"use client";

import { Flex, Spinner, Text } from "@pillar-ui/core";
import { useTranslations } from "next-intl";

export default function Loading() {
  const t = useTranslations("common");

  return (
    <Flex
      direction="col"
      items="center"
      justify="center"
      gap="4"
      className="section"
      style={{ minHeight: "40vh" }}
      role="status"
      aria-live="polite"
    >
      <Spinner size="8" />
      <Text size="4" color="b" low className="H-sr">
        {t("loading")}
      </Text>
    </Flex>
  );
}
