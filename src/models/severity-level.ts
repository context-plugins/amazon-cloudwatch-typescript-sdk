import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A measure of the level of impact of the problem. */
export const SeverityLevel = {
  Informative: "Informative",
  Low: "Low",
  Medium: "Medium",
  High: "High",
} as const;
export type SeverityLevel = (typeof SeverityLevel)[keyof typeof SeverityLevel] | (string & {});

export const severityLevelSchema: EnumSchema<SeverityLevel> = s.enumOf<SeverityLevel>(SeverityLevel);
