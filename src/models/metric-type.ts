import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the SLO monitors either the LATENCY or AVAILABILITY metric that Application Signals collects,
 * this field displays which of those metrics is used.
 */
export const MetricType = {
  Latency: "LATENCY",
  Availability: "AVAILABILITY",
} as const;
export type MetricType = (typeof MetricType)[keyof typeof MetricType] | (string & {});

export const metricTypeSchema: EnumSchema<MetricType> = s.enumOf<MetricType>(MetricType);
