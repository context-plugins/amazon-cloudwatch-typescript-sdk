import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricStreamStatisticsMetricSchema,
  type MetricStreamStatisticsMetric,
} from "./metric-stream-statistics-metric.js";

export type MetricStreamStatisticsConfiguration = {
  /**
   * An array of metric name and namespace pairs that stream the additional statistics listed in the
   * value of the AdditionalStatistics parameter. There can be as many as 100 pairs in the array.
   * All metrics that match the combination of metric name and namespace will be streamed with the
   * additional statistics, no matter their dimensions.
   */
  includeMetrics: MetricStreamStatisticsMetric[];
  /**
   * The list of additional statistics that are to be streamed for the metrics listed in the
   * IncludeMetrics array in this structure. This list can include as many as 20 statistics. If the
   * OutputFormat for the stream is opentelemetry1.0 or opentelemetry0.7, the only valid values are
   * p?? percentile statistics such as p90, p99 and so on. If the OutputFormat for the stream is
   * json, the valid values include the abbreviations for all of the statistics listed in CloudWatch
   * statistics definitions. For example, this includes tm98, wm90, PR(:300), and so on.
   */
  additionalStatistics: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricStreamStatisticsConfigurationSchema: Schema<MetricStreamStatisticsConfiguration> =
  s.object<MetricStreamStatisticsConfiguration>(
    {
      includeMetrics: s.array(s.lazy(() => metricStreamStatisticsMetricSchema)),
      additionalStatistics: s.array(s.string()),
      _keysMap: {
        includeMetrics: "IncludeMetrics",
        additionalStatistics: "AdditionalStatistics",
      },
    },
    { additionalProperties: s.json() },
  );
