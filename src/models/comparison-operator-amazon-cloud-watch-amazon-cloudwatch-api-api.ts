import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The arithmetic operation to use when comparing the aggregated query result and the threshold. The
 * aggregated query result is used as the first operand. Valid values are GreaterThanThreshold,
 * GreaterThanOrEqualToThreshold, LessThanThreshold, and LessThanOrEqualToThreshold.
 */
export const ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi = {
  GreaterThanOrEqualToThreshold: "GreaterThanOrEqualToThreshold",
  GreaterThanThreshold: "GreaterThanThreshold",
  LessThanThreshold: "LessThanThreshold",
  LessThanOrEqualToThreshold: "LessThanOrEqualToThreshold",
  LessThanLowerOrGreaterThanUpperThreshold: "LessThanLowerOrGreaterThanUpperThreshold",
  LessThanLowerThreshold: "LessThanLowerThreshold",
  GreaterThanUpperThreshold: "GreaterThanUpperThreshold",
} as const;
export type ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi =
  | (typeof ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi)[keyof typeof ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi]
  | (string & {});

export const comparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApiSchema: EnumSchema<ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi> =
  s.enumOf<ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi>(
    ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi,
  );
