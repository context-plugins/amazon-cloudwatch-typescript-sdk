import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchIntegrationApi = {
  Logs20140328DeleteIntegration: "Logs_20140328.DeleteIntegration",
} as const;
export type XAmzTargetAmazonCloudWatchIntegrationApi =
  | (typeof XAmzTargetAmazonCloudWatchIntegrationApi)[keyof typeof XAmzTargetAmazonCloudWatchIntegrationApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchIntegrationApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchIntegrationApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchIntegrationApi>(XAmzTargetAmazonCloudWatchIntegrationApi);
