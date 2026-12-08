import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchOperationsApi = {
  Logs20140328FilterLogEvents: "Logs_20140328.FilterLogEvents",
} as const;
export type XAmzTargetAmazonCloudWatchOperationsApi =
  | (typeof XAmzTargetAmazonCloudWatchOperationsApi)[keyof typeof XAmzTargetAmazonCloudWatchOperationsApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchOperationsApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchOperationsApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchOperationsApi>(XAmzTargetAmazonCloudWatchOperationsApi);
