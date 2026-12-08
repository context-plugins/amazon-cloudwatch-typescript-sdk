import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchResourcePolicyApi = {
  Logs20140328DeleteResourcePolicy: "Logs_20140328.DeleteResourcePolicy",
} as const;
export type XAmzTargetAmazonCloudWatchResourcePolicyApi =
  | (typeof XAmzTargetAmazonCloudWatchResourcePolicyApi)[keyof typeof XAmzTargetAmazonCloudWatchResourcePolicyApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchResourcePolicyApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchResourcePolicyApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchResourcePolicyApi>(XAmzTargetAmazonCloudWatchResourcePolicyApi);
