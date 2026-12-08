import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";

export type SingleMetricAnomalyDetector = {
  /**
   * If the CloudWatch metric that provides the time series that the anomaly detector uses as input
   * is in another account, specify that account ID here. If you omit this parameter, the current
   * account is used.
   */
  accountId?: string;
  /** The namespace of the metric to create the anomaly detection model for. */
  namespace?: string;
  /** The name of the metric to create the anomaly detection model for. */
  metricName?: string;
  /** The metric dimensions to create the anomaly detection model for. */
  dimensions?: Dimension[];
  /** The statistic to use for the metric and anomaly detection model. */
  stat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const singleMetricAnomalyDetectorSchema: Schema<SingleMetricAnomalyDetector> =
  s.object<SingleMetricAnomalyDetector>(
    {
      accountId: s.optional(s.string()),
      namespace: s.optional(s.string()),
      metricName: s.optional(s.string()),
      dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
      stat: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        namespace: "Namespace",
        metricName: "MetricName",
        dimensions: "Dimensions",
        stat: "Stat",
      },
    },
    { additionalProperties: s.json() },
  );
