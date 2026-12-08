import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi = {
  GraniteServiceVersion20100801AssociateDatasetKmsKey: "GraniteServiceVersion20100801.AssociateDatasetKmsKey",
} as const;
export type XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi =
  | (typeof XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi)[keyof typeof XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchAmazonCloudwatchApiApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi>(
    XAmzTargetAmazonCloudWatchAmazonCloudwatchApiApi,
  );
