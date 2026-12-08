import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchTransformerApi = {
  Logs20140328DeleteTransformer: "Logs_20140328.DeleteTransformer",
} as const;
export type XAmzTargetAmazonCloudWatchTransformerApi =
  | (typeof XAmzTargetAmazonCloudWatchTransformerApi)[keyof typeof XAmzTargetAmazonCloudWatchTransformerApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchTransformerApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchTransformerApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchTransformerApi>(XAmzTargetAmazonCloudWatchTransformerApi);
