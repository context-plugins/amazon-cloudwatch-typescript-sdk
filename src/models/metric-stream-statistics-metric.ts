import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricStreamStatisticsMetric = {
  /** The namespace of the metric. */
  namespace: string;
  /** The name of the metric. */
  metricName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricStreamStatisticsMetricSchema: Schema<MetricStreamStatisticsMetric> =
  s.object<MetricStreamStatisticsMetric>(
    {
      namespace: s.string(),
      metricName: s.string(),
      _keysMap: {
        namespace: "Namespace",
        metricName: "MetricName",
      },
    },
    { additionalProperties: s.json() },
  );
