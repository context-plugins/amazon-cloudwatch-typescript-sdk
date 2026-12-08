import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchQueryDefinitionApi = {
  Logs20140328DeleteQueryDefinition: "Logs_20140328.DeleteQueryDefinition",
} as const;
export type XAmzTargetAmazonCloudWatchQueryDefinitionApi =
  | (typeof XAmzTargetAmazonCloudWatchQueryDefinitionApi)[keyof typeof XAmzTargetAmazonCloudWatchQueryDefinitionApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchQueryDefinitionApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchQueryDefinitionApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchQueryDefinitionApi>(XAmzTargetAmazonCloudWatchQueryDefinitionApi);
