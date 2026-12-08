import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanaryRunTimeline = {
  /** The start time of the run. */
  started?: Date;
  /** The end time of the run. */
  completed?: Date;
  /** The time at which the metrics will be generated for this run or retries. */
  metricTimestampForRunAndRetries?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryRunTimelineSchema: Schema<CanaryRunTimeline> = s.object<CanaryRunTimeline>(
  {
    started: s.optional(s.dateTime()),
    completed: s.optional(s.dateTime()),
    metricTimestampForRunAndRetries: s.optional(s.dateTime()),
    _keysMap: {
      started: "Started",
      completed: "Completed",
      metricTimestampForRunAndRetries: "MetricTimestampForRunAndRetries",
    },
  },
  { additionalProperties: s.json() },
);
