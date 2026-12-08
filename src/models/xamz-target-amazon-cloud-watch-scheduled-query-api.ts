import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchScheduledQueryApi = {
  Logs20140328CreateScheduledQuery: "Logs_20140328.CreateScheduledQuery",
} as const;
export type XAmzTargetAmazonCloudWatchScheduledQueryApi =
  | (typeof XAmzTargetAmazonCloudWatchScheduledQueryApi)[keyof typeof XAmzTargetAmazonCloudWatchScheduledQueryApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchScheduledQueryApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchScheduledQueryApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchScheduledQueryApi>(XAmzTargetAmazonCloudWatchScheduledQueryApi);
