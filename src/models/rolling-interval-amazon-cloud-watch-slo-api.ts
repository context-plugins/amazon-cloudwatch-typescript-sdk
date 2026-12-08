import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  durationUnitRollingIntervalSchema,
  type DurationUnitRollingInterval,
} from "./duration-unit-rolling-interval.js";

export type RollingIntervalAmazonCloudWatchSloApi = {
  /** Specifies the rolling interval unit. */
  durationUnit: DurationUnitRollingInterval;
  /**
   * Specifies the duration of each rolling interval. For example, if Duration is 7 and DurationUnit
   * is DAY, each rolling interval is seven days.
   */
  duration: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollingIntervalAmazonCloudWatchSloApiSchema: Schema<RollingIntervalAmazonCloudWatchSloApi> =
  s.object<RollingIntervalAmazonCloudWatchSloApi>(
    {
      durationUnit: durationUnitRollingIntervalSchema,
      duration: s.int(),
      _keysMap: {
        durationUnit: "DurationUnit",
        duration: "Duration",
      },
    },
    { additionalProperties: s.json() },
  );
