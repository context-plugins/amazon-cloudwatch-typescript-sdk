import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The arithmetic operation used when comparing the specified metric to the threshold. */
export const ComparisonOperatorAmazonCloudWatchOperationsApi = {
  GreaterThanOrEqualTo: "GreaterThanOrEqualTo",
  GreaterThan: "GreaterThan",
  LessThan: "LessThan",
  LessThanOrEqualTo: "LessThanOrEqualTo",
} as const;
export type ComparisonOperatorAmazonCloudWatchOperationsApi =
  | (typeof ComparisonOperatorAmazonCloudWatchOperationsApi)[keyof typeof ComparisonOperatorAmazonCloudWatchOperationsApi]
  | (string & {});

export const comparisonOperatorAmazonCloudWatchOperationsApiSchema: EnumSchema<ComparisonOperatorAmazonCloudWatchOperationsApi> =
  s.enumOf<ComparisonOperatorAmazonCloudWatchOperationsApi>(ComparisonOperatorAmazonCloudWatchOperationsApi);
