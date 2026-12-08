import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the rolling interval unit. */
export const DurationUnit = {
  Minute: "MINUTE",
  Hour: "HOUR",
  Day: "DAY",
  Month: "MONTH",
} as const;
export type DurationUnit = (typeof DurationUnit)[keyof typeof DurationUnit] | (string & {});

export const durationUnitSchema: EnumSchema<DurationUnit> = s.enumOf<DurationUnit>(DurationUnit);
