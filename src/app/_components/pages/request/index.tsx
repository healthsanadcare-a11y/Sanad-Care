"use client";

import {
  Alert,
  Button,
  Checkbox,
  Flex,
  FormController,
  Grid,
  Heading,
  Input,
  Paper,
  Select,
  Text,
  Textarea,
} from "@pillar-ui/core";
import { Copy, Send, Whatsapp } from "@pillar-ui/icons";
import { useTranslations } from "next-intl";
import { useMemo, useState, type FormEvent } from "react";
import { PERSONAL_INFO } from "@/constants/personalInfo";

type RequestValues = {
  name: string;
  phone: string;
  forWhom: string;
  age: string;
  area: string;
  type: string;
  when: string;
  date: string;
  frequency: string;
  hours: string;
  prescription: string;
  note: string;
  consent: boolean;
};

const EMPTY: RequestValues = {
  name: "",
  phone: "",
  forWhom: "",
  age: "",
  area: "",
  type: "",
  when: "",
  date: "",
  frequency: "",
  hours: "",
  prescription: "",
  note: "",
  consent: false,
};

const FOR_WHOM = ["me", "parent", "relative", "guest"] as const;
const CARE_TYPES = [
  "injection",
  "wound",
  "iv",
  "blood",
  "postop",
  "elderly",
  "iv4",
  "night",
  "other",
] as const;
const WHEN = ["asap", "today", "date"] as const;
const FREQUENCY = ["single", "several", "regular"] as const;
const HOURS = ["half", "day", "night", "full"] as const;
const PRESCRIPTION = ["yes", "no", "send"] as const;

const RequestForm = () => {
  const t = useTranslations("request");
  const [values, setValues] = useState<RequestValues>(EMPTY);
  const [showErrors, setShowErrors] = useState(false);
  const [sent, setSent] = useState<{ url: string; opened: boolean } | null>(null);
  const [copied, setCopied] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const phoneDigits = values.phone.replace(/\D/g, "");

  const set = <K extends keyof RequestValues>(key: K, value: RequestValues[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const message = useMemo(() => {
    const lines = [t("whatsappIntro")];
    const row = (label: string, value: string) => {
      if (value) lines.push(`${label}: ${value}`);
    };

    row(t("labels.name"), values.name);
    row(t("labels.phone"), values.phone);
    row(t("labels.forWhom"), values.forWhom ? t(`info.forWhomOptions.${values.forWhom}`) : "");
    row(t("labels.age"), values.age);
    row(t("labels.area"), values.area);
    row(t("labels.type"), values.type ? t(`care.typeOptions.${values.type}`) : "");
    row(
      t("labels.when"),
      values.when === "date"
        ? values.date
        : values.when
          ? t(`care.whenOptions.${values.when}`)
          : "",
    );
    row(
      t("labels.frequency"),
      values.frequency ? t(`care.frequencyOptions.${values.frequency}`) : "",
    );
    if (values.type === "night") {
      row(t("labels.hours"), values.hours ? t(`care.hoursOptions.${values.hours}`) : "");
    }
    row(
      t("labels.prescription"),
      values.prescription ? t(`care.prescriptionOptions.${values.prescription}`) : "",
    );
    row(t("labels.note"), values.note);

    return lines.join("\n");
  }, [values, t]);

  const isValid =
    values.name.trim() !== "" &&
    phoneDigits.length >= 8 &&
    values.forWhom !== "" &&
    values.age.trim() !== "" &&
    values.area.trim() !== "" &&
    values.type !== "" &&
    values.when !== "" &&
    (values.when !== "date" || values.date >= today) &&
    values.frequency !== "" &&
    (values.type !== "night" || values.hours !== "") &&
    values.prescription !== "" &&
    values.consent;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) {
      setShowErrors(true);
      setSent(null);
      return;
    }

    setShowErrors(false);
    const url = `${PERSONAL_INFO.contact.whatsapp}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    setSent({ url, opened: Boolean(opened) });
    setCopied(false);
  };

  const onCopy = async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent.url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const invalid = (condition: boolean) => showErrors && !condition;

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="request-title">
      <Paper flow="7">
        <Flex direction="col" gap="2">
          <Heading as="h1" size="7" weight="6" id="request-title">
            {t("title")}
          </Heading>
          <Text as="p" size="4" color="b" low>
            {t("subtitle")}
          </Text>
        </Flex>

        {showErrors && !isValid ? (
          <Alert color="d" title={t("required")} message={t("invalid")} />
        ) : null}

        {sent ? (
          sent.opened ? (
            <Alert color="su" title={t("successTitle")} message={t("successMessage")} />
          ) : (
            <Alert color="d" title={t("popupBlockedTitle")} message={t("popupBlocked")} />
          )
        ) : null}

        <Paper flow="4" as="section" aria-labelledby="request-info">
          <Heading as="h2" size="5" weight="6" id="request-info">
            {t("info.heading")}
          </Heading>
          <Grid cols={{ default: "1fr", md: "1fr 1fr" }} gap="4">
            <FormController label={t("info.name")} required>
              <Input
                name="name"
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
                autoComplete="name"
                maxLength={100}
                isInvalid={invalid(values.name.trim() !== "")}
              />
            </FormController>
            <FormController label={t("info.phone")} required>
              <Input
                name="phone"
                type="tel"
                value={values.phone}
                onChange={(e) => set("phone", e.target.value)}
                autoComplete="tel"
                maxLength={30}
                dir="ltr"
                isInvalid={invalid(phoneDigits.length >= 8)}
              />
            </FormController>
            <FormController label={t("info.forWhom")} required>
              <Select
                name="forWhom"
                value={values.forWhom}
                onChange={(e) => set("forWhom", e.target.value)}
                isInvalid={invalid(values.forWhom !== "")}
              >
                <option value="" disabled>
                  —
                </option>
                {FOR_WHOM.map((option) => (
                  <option key={option} value={option}>
                    {t(`info.forWhomOptions.${option}`)}
                  </option>
                ))}
              </Select>
            </FormController>
            <FormController label={t("info.age")} required>
              <Input
                name="age"
                type="number"
                inputMode="numeric"
                min={0}
                max={120}
                value={values.age}
                onChange={(e) => set("age", e.target.value)}
                isInvalid={invalid(values.age.trim() !== "")}
              />
            </FormController>
            <FormController label={t("info.area")} required>
              <Input
                name="area"
                value={values.area}
                onChange={(e) => set("area", e.target.value)}
                maxLength={150}
                isInvalid={invalid(values.area.trim() !== "")}
              />
            </FormController>
          </Grid>
        </Paper>

        <Paper flow="4" as="section" aria-labelledby="request-care">
          <Heading as="h2" size="5" weight="6" id="request-care">
            {t("care.heading")}
          </Heading>
          <Grid cols={{ default: "1fr", md: "1fr 1fr" }} gap="4">
            <FormController label={t("care.type")} required>
              <Select
                name="type"
                value={values.type}
                onChange={(e) => set("type", e.target.value)}
                isInvalid={invalid(values.type !== "")}
              >
                <option value="" disabled>
                  —
                </option>
                {CARE_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {t(`care.typeOptions.${option}`)}
                  </option>
                ))}
              </Select>
            </FormController>
            <FormController label={t("care.when")} required>
              <Select
                name="when"
                value={values.when}
                onChange={(e) => set("when", e.target.value)}
                isInvalid={invalid(values.when !== "")}
              >
                <option value="" disabled>
                  —
                </option>
                {WHEN.map((option) => (
                  <option key={option} value={option}>
                    {t(`care.whenOptions.${option}`)}
                  </option>
                ))}
              </Select>
            </FormController>
            {values.when === "date" ? (
              <FormController label={t("care.whenOptions.date")} required>
                <Input
                  name="date"
                  type="date"
                  min={today}
                  value={values.date}
                  onChange={(e) => set("date", e.target.value)}
                  isInvalid={invalid(values.date !== "" && values.date >= today)}
                />
              </FormController>
            ) : null}
            <FormController label={t("care.frequency")} required>
              <Select
                name="frequency"
                value={values.frequency}
                onChange={(e) => set("frequency", e.target.value)}
                isInvalid={invalid(values.frequency !== "")}
              >
                <option value="" disabled>
                  —
                </option>
                {FREQUENCY.map((option) => (
                  <option key={option} value={option}>
                    {t(`care.frequencyOptions.${option}`)}
                  </option>
                ))}
              </Select>
            </FormController>
            {values.type === "night" ? (
              <FormController label={t("care.hours")} required>
                <Select
                  name="hours"
                  value={values.hours}
                  onChange={(e) => set("hours", e.target.value)}
                  isInvalid={invalid(values.hours !== "")}
                >
                  <option value="" disabled>
                    —
                  </option>
                  {HOURS.map((option) => (
                    <option key={option} value={option}>
                      {t(`care.hoursOptions.${option}`)}
                    </option>
                  ))}
                </Select>
              </FormController>
            ) : null}
            <FormController label={t("care.prescription")} required>
              <Select
                name="prescription"
                value={values.prescription}
                onChange={(e) => set("prescription", e.target.value)}
                isInvalid={invalid(values.prescription !== "")}
              >
                <option value="" disabled>
                  —
                </option>
                {PRESCRIPTION.map((option) => (
                  <option key={option} value={option}>
                    {t(`care.prescriptionOptions.${option}`)}
                  </option>
                ))}
              </Select>
            </FormController>
            <FormController label={t("care.note")}>
              <Textarea
                name="note"
                value={values.note}
                onChange={(e) => set("note", e.target.value)}
                rows={4}
                maxLength={1000}
              />
            </FormController>
          </Grid>
        </Paper>

        <Paper flow="4" as="section" aria-labelledby="request-consent">
          <Heading as="h2" size="5" weight="6" id="request-consent">
            {t("consent.heading")}
          </Heading>
          <Flex gap="3" items="start">
            <Checkbox
              name="consent"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-label={t("consent.text")}
            />
            <Text as="p" size="3" color="b" low id="request-consent-text">
              {t("consent.text")}
            </Text>
          </Flex>
        </Paper>

        <Flex direction="col" gap="4">
          <Flex wrap gap="3">
            <Button
              type="submit"
              size="5"
              icon={<Send width={16} fill="currentColor" />}
              aria-describedby="request-emergency-note"
            >
              {t("submit")}
            </Button>
            {sent ? (
              <>
                <Button
                  as="a"
                  href={sent.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="soft"
                  color="su"
                  size="5"
                  icon={<Whatsapp width={18} />}
                >
                  {t("openWhatsapp")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  color="b"
                  size="5"
                  icon={<Copy width={16} />}
                  onClick={onCopy}
                >
                  {copied ? t("copied") : t("copyLink")}
                </Button>
              </>
            ) : null}
          </Flex>
          <Text as="p" size="2" color="b" low id="request-emergency-note">
            {t("emergencyNote")}
          </Text>
        </Flex>
      </Paper>
    </form>
  );
};

export default RequestForm;
