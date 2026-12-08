import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchLookupTableApi = {
  Logs20140328CreateLookupTable: "Logs_20140328.CreateLookupTable",
} as const;
export type XAmzTargetAmazonCloudWatchLookupTableApi =
  | (typeof XAmzTargetAmazonCloudWatchLookupTableApi)[keyof typeof XAmzTargetAmazonCloudWatchLookupTableApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchLookupTableApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchLookupTableApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchLookupTableApi>(XAmzTargetAmazonCloudWatchLookupTableApi);
