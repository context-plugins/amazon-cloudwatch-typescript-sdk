import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The arithmetic operation to use when comparing the specified metric to the threshold. This is not
 * required if CreateRecommendedSlo is set to true.
 */
export const ComparisonOperatorServiceLevelIndicatorConfig = {
  GreaterThanOrEqualTo: "GreaterThanOrEqualTo",
  GreaterThan: "GreaterThan",
  LessThan: "LessThan",
  LessThanOrEqualTo: "LessThanOrEqualTo",
} as const;
export type ComparisonOperatorServiceLevelIndicatorConfig =
  | (typeof ComparisonOperatorServiceLevelIndicatorConfig)[keyof typeof ComparisonOperatorServiceLevelIndicatorConfig]
  | (string & {});

export const comparisonOperatorServiceLevelIndicatorConfigSchema: EnumSchema<ComparisonOperatorServiceLevelIndicatorConfig> =
  s.enumOf<ComparisonOperatorServiceLevelIndicatorConfig>(ComparisonOperatorServiceLevelIndicatorConfig);
