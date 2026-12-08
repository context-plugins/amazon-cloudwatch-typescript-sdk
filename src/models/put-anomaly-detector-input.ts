import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  anomalyDetectorConfigurationSchema,
  type AnomalyDetectorConfiguration,
} from "./anomaly-detector-configuration.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { metricCharacteristicsSchema, type MetricCharacteristics } from "./metric-characteristics.js";
import {
  metricMathAnomalyDetectorSchema,
  type MetricMathAnomalyDetector,
} from "./metric-math-anomaly-detector.js";
import {
  singleMetricAnomalyDetectorSchema,
  type SingleMetricAnomalyDetector,
} from "./single-metric-anomaly-detector.js";

export type PutAnomalyDetectorInput = {
  /** The namespace of the metric to create the anomaly detection model for. */
  namespace?: string;
  /** The name of the metric to create the anomaly detection model for. */
  metricName?: string;
  /** The metric dimensions to create the anomaly detection model for. */
  dimensions?: Dimension[];
  /** The statistic to use for the metric and the anomaly detection model. */
  stat?: string;
  configuration?: AnomalyDetectorConfiguration;
  metricCharacteristics?: MetricCharacteristics;
  singleMetricAnomalyDetector?: SingleMetricAnomalyDetector;
  metricMathAnomalyDetector?: MetricMathAnomalyDetector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAnomalyDetectorInputSchema: Schema<PutAnomalyDetectorInput> =
  s.object<PutAnomalyDetectorInput>(
    {
      namespace: s.optional(s.string()),
      metricName: s.optional(s.string()),
      dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
      stat: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => anomalyDetectorConfigurationSchema)),
      metricCharacteristics: s.optional(s.lazy(() => metricCharacteristicsSchema)),
      singleMetricAnomalyDetector: s.optional(s.lazy(() => singleMetricAnomalyDetectorSchema)),
      metricMathAnomalyDetector: s.optional(s.lazy(() => metricMathAnomalyDetectorSchema)),
      _keysMap: {
        namespace: "Namespace",
        metricName: "MetricName",
        dimensions: "Dimensions",
        stat: "Stat",
        configuration: "Configuration",
        metricCharacteristics: "MetricCharacteristics",
        singleMetricAnomalyDetector: "SingleMetricAnomalyDetector",
        metricMathAnomalyDetector: "MetricMathAnomalyDetector",
      },
    },
    { additionalProperties: s.json() },
  );
