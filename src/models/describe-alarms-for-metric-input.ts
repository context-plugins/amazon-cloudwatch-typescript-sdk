import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { statisticSchema, type Statistic } from "./statistic.js";
import { unitSchema, type Unit } from "./unit.js";

export type DescribeAlarmsForMetricInput = {
  /** The name of the metric. */
  metricName: string;
  /** The namespace of the metric. */
  namespace: string;
  /**
   * The statistic for the metric, other than percentiles. For percentile statistics, use
   * ExtendedStatistics.
   */
  statistic?: Statistic;
  /** The percentile statistic for the metric. Specify a value between p0.0 and p100. */
  extendedStatistic?: string;
  /**
   * The dimensions associated with the metric. If the metric has any associated dimensions, you
   * must specify them in order for the call to succeed.
   */
  dimensions?: Dimension[];
  /** The period, in seconds, over which the statistic is applied. */
  period?: number;
  /** The unit for the metric. */
  unit?: Unit;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAlarmsForMetricInputSchema: Schema<DescribeAlarmsForMetricInput> =
  s.object<DescribeAlarmsForMetricInput>(
    {
      metricName: s.string(),
      namespace: s.string(),
      statistic: s.optional(s.lazy(() => statisticSchema)),
      extendedStatistic: s.optional(s.string()),
      dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
      period: s.optional(s.int()),
      unit: s.optional(s.lazy(() => unitSchema)),
      _keysMap: {
        metricName: "MetricName",
        namespace: "Namespace",
        statistic: "Statistic",
        extendedStatistic: "ExtendedStatistic",
        dimensions: "Dimensions",
        period: "Period",
        unit: "Unit",
      },
    },
    { additionalProperties: s.json() },
  );
