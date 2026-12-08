import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The arithmetic operation to use when comparing the specified metric to the threshold. This
 * parameter is required if this SLO is tracking the Latency metric.
 */
export const ComparisonOperatorRequestBasedServiceLevelIndicatorConfig = {
  GreaterThanOrEqualTo: "GreaterThanOrEqualTo",
  GreaterThan: "GreaterThan",
  LessThan: "LessThan",
  LessThanOrEqualTo: "LessThanOrEqualTo",
} as const;
export type ComparisonOperatorRequestBasedServiceLevelIndicatorConfig =
  | (typeof ComparisonOperatorRequestBasedServiceLevelIndicatorConfig)[keyof typeof ComparisonOperatorRequestBasedServiceLevelIndicatorConfig]
  | (string & {});

export const comparisonOperatorRequestBasedServiceLevelIndicatorConfigSchema: EnumSchema<ComparisonOperatorRequestBasedServiceLevelIndicatorConfig> =
  s.enumOf<ComparisonOperatorRequestBasedServiceLevelIndicatorConfig>(
    ComparisonOperatorRequestBasedServiceLevelIndicatorConfig,
  );
