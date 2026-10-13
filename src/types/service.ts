export interface Lang {
  en: string;
  fr: string;
  ar: string;
}

/** A value authored once per locale. */
export type LocalizedText = Lang;

/** A list authored once per locale. */
export interface LocalizedArray {
  en: string[];
  fr: string[];
  ar: string[];
}

/** Stable ids for the clinical procedures in `prestationsInfirmieres`. */
export type ProcedureId =
  | "standard-nursing-visit"
  | "blood-sampling"
  | "simple-dressing"
  | "complex-dressing"
  | "im-injection"
  | "sc-injection"
  | "iv-infusion"
  | "stitch-removal"
  | "glucose-insulin"
  | "cardio-monitoring";

/**
 * Legacy plan ids still referenced by the service catalog data. The plan
 * pricing concept was removed from the site; the ids are kept only so the
 * data file keeps its shape.
 */
export type PackId = "essential" | "suivi" | "intensif" | "vip";
