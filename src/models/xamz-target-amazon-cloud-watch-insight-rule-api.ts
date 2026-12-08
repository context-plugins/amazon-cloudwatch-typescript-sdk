import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchInsightRuleApi = {
  GraniteServiceVersion20100801DeleteInsightRules: "GraniteServiceVersion20100801.DeleteInsightRules",
} as const;
export type XAmzTargetAmazonCloudWatchInsightRuleApi =
  | (typeof XAmzTargetAmazonCloudWatchInsightRuleApi)[keyof typeof XAmzTargetAmazonCloudWatchInsightRuleApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchInsightRuleApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchInsightRuleApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchInsightRuleApi>(XAmzTargetAmazonCloudWatchInsightRuleApi);
