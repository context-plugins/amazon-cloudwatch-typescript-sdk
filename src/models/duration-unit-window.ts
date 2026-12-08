import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit of time for the exclusion window duration. Valid values: MINUTE, HOUR, DAY, MONTH. */
export const DurationUnitWindow = {
  Minute: "MINUTE",
  Hour: "HOUR",
  Day: "DAY",
  Month: "MONTH",
} as const;
export type DurationUnitWindow = (typeof DurationUnitWindow)[keyof typeof DurationUnitWindow] | (string & {});

export const durationUnitWindowSchema: EnumSchema<DurationUnitWindow> =
  s.enumOf<DurationUnitWindow>(DurationUnitWindow);
