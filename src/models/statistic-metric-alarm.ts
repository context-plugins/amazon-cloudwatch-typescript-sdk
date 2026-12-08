import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The statistic for the metric associated with the alarm, other than percentile. For percentile
 * statistics, use ExtendedStatistic.
 */
export const StatisticMetricAlarm = {
  SampleCount: "SampleCount",
  Average: "Average",
  Sum: "Sum",
  Minimum: "Minimum",
  Maximum: "Maximum",
} as const;
export type StatisticMetricAlarm =
  | (typeof StatisticMetricAlarm)[keyof typeof StatisticMetricAlarm]
  | (string & {});

export const statisticMetricAlarmSchema: EnumSchema<StatisticMetricAlarm> =
  s.enumOf<StatisticMetricAlarm>(StatisticMetricAlarm);
