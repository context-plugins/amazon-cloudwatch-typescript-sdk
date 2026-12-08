import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchSourceApi = {
  Logs20140328AssociateSourceToS3TableIntegration: "Logs_20140328.AssociateSourceToS3TableIntegration",
} as const;
export type XAmzTargetAmazonCloudWatchSourceApi =
  | (typeof XAmzTargetAmazonCloudWatchSourceApi)[keyof typeof XAmzTargetAmazonCloudWatchSourceApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchSourceApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchSourceApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchSourceApi>(XAmzTargetAmazonCloudWatchSourceApi);
