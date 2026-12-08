import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduleConfiguration = {
  /**
   * The schedule expression that defines how often the underlying CloudWatch Logs scheduled query
   * runs. Specify a rate() expression, for example rate(5 minutes).
   */
  scheduleExpression: string;
  /**
   * The offset, in seconds, before the scheduled execution time at which the query time range
   * begins. For example, an offset of 360 (6 minutes) on a query running at 12:05:00 starts the
   * query time range at 11:59:00.
   */
  startTimeOffset: number;
  /**
   * The offset, in seconds, before the scheduled execution time at which the query time range ends.
   * Must be non-negative and less than StartTimeOffset. The default is 0.
   */
  endTimeOffset?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleConfigurationSchema: Schema<ScheduleConfiguration> = s.object<ScheduleConfiguration>(
  {
    scheduleExpression: s.string(),
    startTimeOffset: s.int(),
    endTimeOffset: s.optional(s.int()),
    _keysMap: {
      scheduleExpression: "ScheduleExpression",
      startTimeOffset: "StartTimeOffset",
      endTimeOffset: "EndTimeOffset",
    },
  },
  { additionalProperties: s.json() },
);
