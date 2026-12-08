import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the SLO is to monitor either the LATENCY or AVAILABILITY metric that Application Signals
 * collects, use this field to specify which of those metrics is used.
 */
export const MetricTypeVariantApdjyh = {
  Latency: "LATENCY",
  Availability: "AVAILABILITY",
} as const;
export type MetricTypeVariantApdjyh =
  | (typeof MetricTypeVariantApdjyh)[keyof typeof MetricTypeVariantApdjyh]
  | (string & {});

export const metricTypeVariantApdjyhSchema: EnumSchema<MetricTypeVariantApdjyh> =
  s.enumOf<MetricTypeVariantApdjyh>(MetricTypeVariantApdjyh);
