import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchIndexPolicyApi = {
  Logs20140328DeleteIndexPolicy: "Logs_20140328.DeleteIndexPolicy",
} as const;
export type XAmzTargetAmazonCloudWatchIndexPolicyApi =
  | (typeof XAmzTargetAmazonCloudWatchIndexPolicyApi)[keyof typeof XAmzTargetAmazonCloudWatchIndexPolicyApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchIndexPolicyApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchIndexPolicyApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchIndexPolicyApi>(XAmzTargetAmazonCloudWatchIndexPolicyApi);
