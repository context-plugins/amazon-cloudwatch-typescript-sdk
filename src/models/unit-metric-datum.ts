import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you are using a Put operation, this defines what unit you want to use when storing the
 * metric. In a Get operation, this displays the unit that is used for the metric.
 */
export const UnitMetricDatum = {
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
export type UnitMetricDatum = (typeof UnitMetricDatum)[keyof typeof UnitMetricDatum] | (string & {});

export const unitMetricDatumSchema: EnumSchema<UnitMetricDatum> = s.enumOf<UnitMetricDatum>(UnitMetricDatum);
