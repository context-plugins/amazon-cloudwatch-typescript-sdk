import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchSyslogConfigurationApi = {
  Logs20140328DeleteSyslogConfiguration: "Logs_20140328.DeleteSyslogConfiguration",
} as const;
export type XAmzTargetAmazonCloudWatchSyslogConfigurationApi =
  | (typeof XAmzTargetAmazonCloudWatchSyslogConfigurationApi)[keyof typeof XAmzTargetAmazonCloudWatchSyslogConfigurationApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchSyslogConfigurationApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchSyslogConfigurationApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchSyslogConfigurationApi>(
    XAmzTargetAmazonCloudWatchSyslogConfigurationApi,
  );
