import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit for a given metric. If you omit Unit, all data that was collected with any unit is
 * returned, along with the corresponding units that were specified when the data was reported to
 * CloudWatch. If you specify a unit, the operation returns only data that was collected with that
 * unit specified. If you specify a unit that does not match the data collected, the results of the
 * operation are null. CloudWatch does not perform unit conversions.
 */
export const UnitGetMetricStatisticsInput = {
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
export type UnitGetMetricStatisticsInput =
  | (typeof UnitGetMetricStatisticsInput)[keyof typeof UnitGetMetricStatisticsInput]
  | (string & {});

export const unitGetMetricStatisticsInputSchema: EnumSchema<UnitGetMetricStatisticsInput> =
  s.enumOf<UnitGetMetricStatisticsInput>(UnitGetMetricStatisticsInput);
