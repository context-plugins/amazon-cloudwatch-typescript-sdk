import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDataQuerySchema, type MetricDataQuery } from "./metric-data-query.js";

export type MetricMathAnomalyDetector = {
  /**
   * An array of metric data query structures that enables you to create an anomaly detector based
   * on the result of a metric math expression. Each item in MetricDataQueries gets a metric or
   * performs a math expression. One item in MetricDataQueries is the expression that provides the
   * time series that the anomaly detector uses as input. Designate the expression by setting
   * ReturnData to true for this object in the array. For all other expressions and metrics, set
   * ReturnData to false. The designated expression must return a single time series.
   */
  metricDataQueries?: MetricDataQuery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricMathAnomalyDetectorSchema: Schema<MetricMathAnomalyDetector> =
  s.object<MetricMathAnomalyDetector>(
    {
      metricDataQueries: s.optional(s.array(s.lazy(() => metricDataQuerySchema))),
      _keysMap: {
        metricDataQueries: "MetricDataQueries",
      },
    },
    { additionalProperties: s.json() },
  );
