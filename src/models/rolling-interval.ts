import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationUnitSchema, type DurationUnit } from "./duration-unit.js";

export type RollingInterval = {
  /** Specifies the rolling interval unit. */
  durationUnit: DurationUnit;
  /**
   * Specifies the duration of each rolling interval. For example, if Duration is 7 and DurationUnit
   * is DAY, each rolling interval is seven days.
   */
  duration: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollingIntervalSchema: Schema<RollingInterval> = s.object<RollingInterval>(
  {
    durationUnit: durationUnitSchema,
    duration: s.int(),
    _keysMap: {
      durationUnit: "DurationUnit",
      duration: "Duration",
    },
  },
  { additionalProperties: s.json() },
);
