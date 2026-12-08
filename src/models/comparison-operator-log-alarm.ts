import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The arithmetic operation to use when comparing the aggregated query result and the threshold. The
 * aggregated query result is used as the first operand.
 */
export const ComparisonOperatorLogAlarm = {
  GreaterThanOrEqualToThreshold: "GreaterThanOrEqualToThreshold",
  GreaterThanThreshold: "GreaterThanThreshold",
  LessThanThreshold: "LessThanThreshold",
  LessThanOrEqualToThreshold: "LessThanOrEqualToThreshold",
  LessThanLowerOrGreaterThanUpperThreshold: "LessThanLowerOrGreaterThanUpperThreshold",
  LessThanLowerThreshold: "LessThanLowerThreshold",
  GreaterThanUpperThreshold: "GreaterThanUpperThreshold",
} as const;
export type ComparisonOperatorLogAlarm =
  | (typeof ComparisonOperatorLogAlarm)[keyof typeof ComparisonOperatorLogAlarm]
  | (string & {});

export const comparisonOperatorLogAlarmSchema: EnumSchema<ComparisonOperatorLogAlarm> =
  s.enumOf<ComparisonOperatorLogAlarm>(ComparisonOperatorLogAlarm);
