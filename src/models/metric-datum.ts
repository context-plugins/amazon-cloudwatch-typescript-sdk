import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { statisticSetSchema, type StatisticSet } from "./statistic-set.js";
import { unitMetricDatumSchema, type UnitMetricDatum } from "./unit-metric-datum.js";

export type MetricDatum = {
  /** The name of the metric. */
  metricName: string;
  /** The dimensions associated with the metric. */
  dimensions?: Dimension[];
  /**
   * The time the metric data was received, expressed as the number of milliseconds since Jan 1,
   * 1970 00:00:00 UTC.
   */
  timestamp?: Date;
  /**
   * The value for the metric. Although the parameter accepts numbers of type Double, CloudWatch
   * rejects values that are either too small or too large. Values must be in the range of -2^360 to
   * 2^360. In addition, special values (for example, NaN, +Infinity, -Infinity) are not supported.
   */
  value?: number;
  statisticValues?: StatisticSet;
  /**
   * Array of numbers representing the values for the metric during the period. Each unique value is
   * listed just once in this array, and the corresponding number in the Counts array specifies the
   * number of times that value occurred during the period. You can include up to 150 unique values
   * in each PutMetricData action that specifies a Values array. Although the Values array accepts
   * numbers of type Double, CloudWatch rejects values that are either too small or too large.
   * Values must be in the range of -2^360 to 2^360. In addition, special values (for example, NaN,
   * +Infinity, -Infinity) are not suppo
   */
  values?: number[];
  /**
   * Array of numbers that is used along with the Values array. Each number in the Count array is
   * the number of times the corresponding value in the Values array occurred during the period. If
   * you omit the Counts array, the default of 1 is used as the value for each count. If you include
   * a Counts array, it must include the same amount of values as the Values array.
   */
  counts?: number[];
  /**
   * When you are using a Put operation, this defines what unit you want to use when storing the
   * metric. In a Get operation, this displays the unit that is used for the metric.
   */
  unit?: UnitMetricDatum;
  /**
   * Valid values are 1 and 60. Setting this to 1 specifies this metric as a high-resolution metric,
   * so that CloudWatch stores the metric with sub-minute resolution down to one second. Setting
   * this to 60 specifies this metric as a regular-resolution metric, which CloudWatch stores at
   * 1-minute resolution. Currently, high resolution is available only for custom metrics. For more
   * information about high-resolution metrics, see High-Resolution Metrics in the Amazon CloudWatch
   * User Guide. This field is optional, if you do not specify it the default of 60 is used.
   */
  storageResolution?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDatumSchema: Schema<MetricDatum> = s.object<MetricDatum>(
  {
    metricName: s.string(),
    dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
    timestamp: s.optional(s.dateTime()),
    value: s.optional(s.float64()),
    statisticValues: s.optional(s.lazy(() => statisticSetSchema)),
    values: s.optional(s.array(s.float64())),
    counts: s.optional(s.array(s.float64())),
    unit: s.optional(s.lazy(() => unitMetricDatumSchema)),
    storageResolution: s.optional(s.int()),
    _keysMap: {
      metricName: "MetricName",
      dimensions: "Dimensions",
      timestamp: "Timestamp",
      value: "Value",
      statisticValues: "StatisticValues",
      values: "Values",
      counts: "Counts",
      unit: "Unit",
      storageResolution: "StorageResolution",
    },
  },
  { additionalProperties: s.json() },
);
