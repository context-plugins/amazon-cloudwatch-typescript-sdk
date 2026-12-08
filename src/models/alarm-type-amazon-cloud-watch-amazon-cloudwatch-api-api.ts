import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of alarm, either metric alarm or composite alarm. */
export const AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi = {
  CompositeAlarm: "CompositeAlarm",
  MetricAlarm: "MetricAlarm",
  LogAlarm: "LogAlarm",
} as const;
export type AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi =
  | (typeof AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi)[keyof typeof AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi]
  | (string & {});

export const alarmTypeAmazonCloudWatchAmazonCloudwatchApiApiSchema: EnumSchema<AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi> =
  s.enumOf<AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi>(AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi);
