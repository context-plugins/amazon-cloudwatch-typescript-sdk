import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import {
  metricMathAnomalyDetectorSchema,
  type MetricMathAnomalyDetector,
} from "./metric-math-anomaly-detector.js";
import {
  singleMetricAnomalyDetectorSchema,
  type SingleMetricAnomalyDetector,
} from "./single-metric-anomaly-detector.js";

export type DeleteAnomalyDetectorInput = {
  /**
   * Specifies the unique identifier of the anomaly detector to delete. If you specify this
   * parameter, you do not need to specify a metric to identify the detector.
   */
  anomalyDetectorId?: string;
  /** The namespace associated with the anomaly detection model to delete. */
  namespace?: string;
  /** The metric name associated with the anomaly detection model to delete. */
  metricName?: string;
  /** The metric dimensions associated with the anomaly detection model to delete. */
  dimensions?: Dimension[];
  /** The statistic associated with the anomaly detection model to delete. */
  stat?: string;
  singleMetricAnomalyDetector?: SingleMetricAnomalyDetector;
  metricMathAnomalyDetector?: MetricMathAnomalyDetector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAnomalyDetectorInputSchema: Schema<DeleteAnomalyDetectorInput> =
  s.object<DeleteAnomalyDetectorInput>(
    {
      anomalyDetectorId: s.optional(s.string()),
      namespace: s.optional(s.string()),
      metricName: s.optional(s.string()),
      dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
      stat: s.optional(s.string()),
      singleMetricAnomalyDetector: s.optional(s.lazy(() => singleMetricAnomalyDetectorSchema)),
      metricMathAnomalyDetector: s.optional(s.lazy(() => metricMathAnomalyDetectorSchema)),
      _keysMap: {
        anomalyDetectorId: "AnomalyDetectorId",
        namespace: "Namespace",
        metricName: "MetricName",
        dimensions: "Dimensions",
        stat: "Stat",
        singleMetricAnomalyDetector: "SingleMetricAnomalyDetector",
        metricMathAnomalyDetector: "MetricMathAnomalyDetector",
      },
    },
    { additionalProperties: s.json() },
  );
