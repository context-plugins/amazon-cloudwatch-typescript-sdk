import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchDataProtectionPolicyApi = {
  Logs20140328DeleteDataProtectionPolicy: "Logs_20140328.DeleteDataProtectionPolicy",
} as const;
export type XAmzTargetAmazonCloudWatchDataProtectionPolicyApi =
  | (typeof XAmzTargetAmazonCloudWatchDataProtectionPolicyApi)[keyof typeof XAmzTargetAmazonCloudWatchDataProtectionPolicyApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchDataProtectionPolicyApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchDataProtectionPolicyApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchDataProtectionPolicyApi>(
    XAmzTargetAmazonCloudWatchDataProtectionPolicyApi,
  );
