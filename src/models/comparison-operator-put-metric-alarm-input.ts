import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The arithmetic operation to use when comparing the specified statistic and threshold. The
 * specified statistic value is used as the first operand. The values
 * LessThanLowerOrGreaterThanUpperThreshold, LessThanLowerThreshold, and GreaterThanUpperThreshold
 * are used only for alarms based on anomaly detection models.
 */
export const ComparisonOperatorPutMetricAlarmInput = {
  GreaterThanOrEqualToThreshold: "GreaterThanOrEqualToThreshold",
  GreaterThanThreshold: "GreaterThanThreshold",
  LessThanThreshold: "LessThanThreshold",
  LessThanOrEqualToThreshold: "LessThanOrEqualToThreshold",
  LessThanLowerOrGreaterThanUpperThreshold: "LessThanLowerOrGreaterThanUpperThreshold",
  LessThanLowerThreshold: "LessThanLowerThreshold",
  GreaterThanUpperThreshold: "GreaterThanUpperThreshold",
} as const;
export type ComparisonOperatorPutMetricAlarmInput =
  | (typeof ComparisonOperatorPutMetricAlarmInput)[keyof typeof ComparisonOperatorPutMetricAlarmInput]
  | (string & {});

export const comparisonOperatorPutMetricAlarmInputSchema: EnumSchema<ComparisonOperatorPutMetricAlarmInput> =
  s.enumOf<ComparisonOperatorPutMetricAlarmInput>(ComparisonOperatorPutMetricAlarmInput);
