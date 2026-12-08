import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The speed at which the anomaly detection model adapts to sustained changes in the metric's
 * baseline. Faster adaptation lets the model track shifting workloads sooner, but increases the
 * chance that the model treats a real, lasting change as normal. Valid values: FAST - The model
 * adapts quickly to sustained changes in the baseline. NORMAL - The model adapts at a moderate
 * pace. This is the default value. SLOW - The model adapts slowly, reducing the risk of treating a
 * real change as normal.
 */
export const AdaptationSpeed = {
  Fast: "FAST",
  Normal: "NORMAL",
  Slow: "SLOW",
} as const;
export type AdaptationSpeed = (typeof AdaptationSpeed)[keyof typeof AdaptationSpeed] | (string & {});

export const adaptationSpeedSchema: EnumSchema<AdaptationSpeed> = s.enumOf<AdaptationSpeed>(AdaptationSpeed);
