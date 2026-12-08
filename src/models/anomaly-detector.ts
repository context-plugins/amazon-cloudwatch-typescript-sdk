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
import {
  stateValueAmazonCloudWatchAnomalyDetectorApiSchema,
  type StateValueAmazonCloudWatchAnomalyDetectorApi,
} from "./state-value-amazon-cloud-watch-anomaly-detector-api.js";

export type AnomalyDetector = {
  /**
   * The unique identifier of the anomaly detector. The identifier does not restrict access to a
   * specific anomaly detector in an IAM policy. Permissions for anomaly detector operations apply
   * to all anomaly detectors in the account.
   */
  anomalyDetectorId?: string;
  /** The namespace of the metric associated with the anomaly detection model. */
  namespace?: string;
  /** The name of the metric associated with the anomaly detection model. */
  metricName?: string;
  /** The metric dimensions associated with the anomaly detection model. */
  dimensions?: Dimension[];
  /** The statistic associated with the anomaly detection model. */
  stat?: string;
  configuration?: AnomalyDetectorConfiguration;
  /** The current status of the anomaly detector's training. */
  stateValue?: StateValueAmazonCloudWatchAnomalyDetectorApi;
  metricCharacteristics?: MetricCharacteristics;
  singleMetricAnomalyDetector?: SingleMetricAnomalyDetector;
  metricMathAnomalyDetector?: MetricMathAnomalyDetector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyDetectorSchema: Schema<AnomalyDetector> = s.object<AnomalyDetector>(
  {
    anomalyDetectorId: s.optional(s.string()),
    namespace: s.optional(s.string()),
    metricName: s.optional(s.string()),
    dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
    stat: s.optional(s.string()),
    configuration: s.optional(s.lazy(() => anomalyDetectorConfigurationSchema)),
    stateValue: s.optional(s.lazy(() => stateValueAmazonCloudWatchAnomalyDetectorApiSchema)),
    metricCharacteristics: s.optional(s.lazy(() => metricCharacteristicsSchema)),
    singleMetricAnomalyDetector: s.optional(s.lazy(() => singleMetricAnomalyDetectorSchema)),
    metricMathAnomalyDetector: s.optional(s.lazy(() => metricMathAnomalyDetectorSchema)),
    _keysMap: {
      anomalyDetectorId: "AnomalyDetectorId",
      namespace: "Namespace",
      metricName: "MetricName",
      dimensions: "Dimensions",
      stat: "Stat",
      configuration: "Configuration",
      stateValue: "StateValue",
      metricCharacteristics: "MetricCharacteristics",
      singleMetricAnomalyDetector: "SingleMetricAnomalyDetector",
      metricMathAnomalyDetector: "MetricMathAnomalyDetector",
    },
  },
  { additionalProperties: s.json() },
);
