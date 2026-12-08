import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatisticAmazonCloudWatchAmazonCloudwatchApiApi = {
  SampleCount: "SampleCount",
  Average: "Average",
  Sum: "Sum",
  Minimum: "Minimum",
  Maximum: "Maximum",
} as const;
export type StatisticAmazonCloudWatchAmazonCloudwatchApiApi =
  | (typeof StatisticAmazonCloudWatchAmazonCloudwatchApiApi)[keyof typeof StatisticAmazonCloudWatchAmazonCloudwatchApiApi]
  | (string & {});

export const statisticAmazonCloudWatchAmazonCloudwatchApiApiSchema: EnumSchema<StatisticAmazonCloudWatchAmazonCloudwatchApiApi> =
  s.enumOf<StatisticAmazonCloudWatchAmazonCloudwatchApiApi>(StatisticAmazonCloudWatchAmazonCloudwatchApiApi);
