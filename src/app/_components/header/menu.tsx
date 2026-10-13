"use client";

import { Flex } from "@pillar-ui/core";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

import { useHeaderLinks } from "./header.data";

export default function DesktopMenu() {
  const pathname = usePathname();
  const t = useTranslations("header");
  const LINKS = useHeaderLinks();

  return (
    <nav aria-label={t("navigation")} className="luxury-nav slide-down-animation">
      <Flex as="ul" className="luxury-nav__list">
        {LINKS.map(({ href, label }) => {
          const currentPath = `/${pathname.split("/").slice(2).join("/")}`;
          const isActive = currentPath === href || currentPath.startsWith(`${href}/`);
          const data = isActive ? ({ "aria-current": "page" } as const) : undefined;
          return (
            <Flex key={href} className="luxury-nav__item">
              <Flex
                aria-label={label}
                {...data}
                as={Link}
                gap="2"
                items="center"
                href={href}
                className="luxury-nav__link"
              >
                {label}
              </Flex>
            </Flex>
          );
        })}
      </Flex>
    </nav>
  );
}
