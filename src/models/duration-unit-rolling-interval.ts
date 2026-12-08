import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the rolling interval unit. */
export const DurationUnitRollingInterval = {
  Minute: "MINUTE",
  Hour: "HOUR",
  Day: "DAY",
  Month: "MONTH",
} as const;
export type DurationUnitRollingInterval =
  | (typeof DurationUnitRollingInterval)[keyof typeof DurationUnitRollingInterval]
  | (string & {});

export const durationUnitRollingIntervalSchema: EnumSchema<DurationUnitRollingInterval> =
  s.enumOf<DurationUnitRollingInterval>(DurationUnitRollingInterval);
