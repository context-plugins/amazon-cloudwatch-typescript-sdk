import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The aggressiveness with which CloudWatch filters outliers from the metric data that the anomaly
 * detection model uses. Stronger filtering excludes more extreme values, which can produce a
 * tighter band of expected values but may also suppress legitimate spikes. Valid values: MINIMAL -
 * Excludes only the most extreme outliers. MODERATE - Excludes a moderate range of outliers. This
 * is the default value. STRICT - Excludes a wider range of outliers, which can suppress legitimate
 * spikes.
 */
export const OutlierFilteringStrength = {
  Minimal: "MINIMAL",
  Moderate: "MODERATE",
  Strict: "STRICT",
} as const;
export type OutlierFilteringStrength =
  | (typeof OutlierFilteringStrength)[keyof typeof OutlierFilteringStrength]
  | (string & {});

export const outlierFilteringStrengthSchema: EnumSchema<OutlierFilteringStrength> =
  s.enumOf<OutlierFilteringStrength>(OutlierFilteringStrength);
