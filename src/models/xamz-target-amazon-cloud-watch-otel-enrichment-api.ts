import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchOTelEnrichmentApi = {
  GraniteServiceVersion20100801GetOTelEnrichment: "GraniteServiceVersion20100801.GetOTelEnrichment",
} as const;
export type XAmzTargetAmazonCloudWatchOTelEnrichmentApi =
  | (typeof XAmzTargetAmazonCloudWatchOTelEnrichmentApi)[keyof typeof XAmzTargetAmazonCloudWatchOTelEnrichmentApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchOTelEnrichmentApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchOTelEnrichmentApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchOTelEnrichmentApi>(XAmzTargetAmazonCloudWatchOTelEnrichmentApi);
