import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the value of value is in seconds, minutes, or hours. */
export const SuppressionUnit = {
  Seconds: "SECONDS",
  Minutes: "MINUTES",
  Hours: "HOURS",
} as const;
export type SuppressionUnit = (typeof SuppressionUnit)[keyof typeof SuppressionUnit] | (string & {});

export const suppressionUnitSchema: EnumSchema<SuppressionUnit> = s.enumOf<SuppressionUnit>(SuppressionUnit);
