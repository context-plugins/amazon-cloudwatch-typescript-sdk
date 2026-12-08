import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchQueryApi = {
  Logs20140328DescribeQueries: "Logs_20140328.DescribeQueries",
} as const;
export type XAmzTargetAmazonCloudWatchQueryApi =
  | (typeof XAmzTargetAmazonCloudWatchQueryApi)[keyof typeof XAmzTargetAmazonCloudWatchQueryApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchQueryApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchQueryApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchQueryApi>(XAmzTargetAmazonCloudWatchQueryApi);
