import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The standard unit for the data point. */
export const UnitAmazonCloudWatchAmazonCloudwatchApiApi = {
  Seconds: "Seconds",
  Microseconds: "Microseconds",
  Milliseconds: "Milliseconds",
  Bytes: "Bytes",
  Kilobytes: "Kilobytes",
  Megabytes: "Megabytes",
  Gigabytes: "Gigabytes",
  Terabytes: "Terabytes",
  Bits: "Bits",
  Kilobits: "Kilobits",
  Megabits: "Megabits",
  Gigabits: "Gigabits",
  Terabits: "Terabits",
  Percent: "Percent",
  Count: "Count",
  BytesSecond: "Bytes/Second",
  KilobytesSecond: "Kilobytes/Second",
  MegabytesSecond: "Megabytes/Second",
  GigabytesSecond: "Gigabytes/Second",
  TerabytesSecond: "Terabytes/Second",
  BitsSecond: "Bits/Second",
  KilobitsSecond: "Kilobits/Second",
  MegabitsSecond: "Megabits/Second",
  GigabitsSecond: "Gigabits/Second",
  TerabitsSecond: "Terabits/Second",
  CountSecond: "Count/Second",
  None: "None",
} as const;
export type UnitAmazonCloudWatchAmazonCloudwatchApiApi =
  | (typeof UnitAmazonCloudWatchAmazonCloudwatchApiApi)[keyof typeof UnitAmazonCloudWatchAmazonCloudwatchApiApi]
  | (string & {});

export const unitAmazonCloudWatchAmazonCloudwatchApiApiSchema: EnumSchema<UnitAmazonCloudWatchAmazonCloudwatchApiApi> =
  s.enumOf<UnitAmazonCloudWatchAmazonCloudwatchApiApi>(UnitAmazonCloudWatchAmazonCloudwatchApiApi);
