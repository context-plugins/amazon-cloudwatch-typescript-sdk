import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit of measure for the statistic. For example, the units for the Amazon EC2 NetworkIn metric
 * are Bytes because NetworkIn tracks the number of bytes that an instance receives on all network
 * interfaces. You can also specify a unit when you create a custom metric. Units help provide
 * conceptual meaning to your data. Metric data points that specify a unit of measure, such as
 * Percent, are aggregated separately. If you are creating an alarm based on a metric math
 * expression, you can specify the unit for each metric (if needed) within the objects in the
 * Metrics array. If you don't specify Unit, C
 */
export const UnitPutMetricAlarmInput = {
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
export type UnitPutMetricAlarmInput =
  | (typeof UnitPutMetricAlarmInput)[keyof typeof UnitPutMetricAlarmInput]
  | (string & {});

export const unitPutMetricAlarmInputSchema: EnumSchema<UnitPutMetricAlarmInput> =
  s.enumOf<UnitPutMetricAlarmInput>(UnitPutMetricAlarmInput);
