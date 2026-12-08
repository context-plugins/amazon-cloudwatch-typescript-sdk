import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The statistic for the metric specified in MetricName, other than percentile. For percentile
 * statistics, use ExtendedStatistic. When you call PutMetricAlarm and specify a MetricName, you
 * must specify either Statistic or ExtendedStatistic, but not both.
 */
export const StatisticPutMetricAlarmInput = {
  SampleCount: "SampleCount",
  Average: "Average",
  Sum: "Sum",
  Minimum: "Minimum",
  Maximum: "Maximum",
} as const;
export type StatisticPutMetricAlarmInput =
  | (typeof StatisticPutMetricAlarmInput)[keyof typeof StatisticPutMetricAlarmInput]
  | (string & {});

export const statisticPutMetricAlarmInputSchema: EnumSchema<StatisticPutMetricAlarmInput> =
  s.enumOf<StatisticPutMetricAlarmInput>(StatisticPutMetricAlarmInput);
