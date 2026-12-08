import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchAlarmsApi = {
  GraniteServiceVersion20100801DeleteAlarms: "GraniteServiceVersion20100801.DeleteAlarms",
} as const;
export type XAmzTargetAmazonCloudWatchAlarmsApi =
  | (typeof XAmzTargetAmazonCloudWatchAlarmsApi)[keyof typeof XAmzTargetAmazonCloudWatchAlarmsApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchAlarmsApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchAlarmsApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchAlarmsApi>(XAmzTargetAmazonCloudWatchAlarmsApi);
