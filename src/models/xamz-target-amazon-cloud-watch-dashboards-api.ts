import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchDashboardsApi = {
  GraniteServiceVersion20100801DeleteDashboards: "GraniteServiceVersion20100801.DeleteDashboards",
} as const;
export type XAmzTargetAmazonCloudWatchDashboardsApi =
  | (typeof XAmzTargetAmazonCloudWatchDashboardsApi)[keyof typeof XAmzTargetAmazonCloudWatchDashboardsApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchDashboardsApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchDashboardsApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchDashboardsApi>(XAmzTargetAmazonCloudWatchDashboardsApi);
