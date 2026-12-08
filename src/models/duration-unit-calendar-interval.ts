import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the calendar interval unit. */
export const DurationUnitCalendarInterval = {
  Minute: "MINUTE",
  Hour: "HOUR",
  Day: "DAY",
  Month: "MONTH",
} as const;
export type DurationUnitCalendarInterval =
  | (typeof DurationUnitCalendarInterval)[keyof typeof DurationUnitCalendarInterval]
  | (string & {});

export const durationUnitCalendarIntervalSchema: EnumSchema<DurationUnitCalendarInterval> =
  s.enumOf<DurationUnitCalendarInterval>(DurationUnitCalendarInterval);
