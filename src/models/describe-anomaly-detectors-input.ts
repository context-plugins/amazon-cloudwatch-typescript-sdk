import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyDetectorTypeSchema, type AnomalyDetectorType } from "./anomaly-detector-type.js";
import { dimensionSchema, type Dimension } from "./dimension.js";

export type DescribeAnomalyDetectorsInput = {
  /**
   * Specifies the unique identifiers of the anomaly detectors to describe. You can specify up to 50
   * identifiers. If you specify this parameter, you cannot also specify the Namespace, MetricName,
   * Dimensions, or AnomalyDetectorTypes metric filters.
   */
  anomalyDetectorIds?: string[];
  /** Use the token returned by the previous operation to request the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return in one operation. The maximum value that you can
   * specify is 100. To retrieve the remaining results, make another call with the returned
   * NextToken value.
   */
  maxResults?: number;
  /**
   * Limits the results to only the anomaly detection models that are associated with the specified
   * namespace.
   */
  namespace?: string;
  /**
   * Limits the results to only the anomaly detection models that are associated with the specified
   * metric name. If there are multiple metrics with this name in different namespaces that have
   * anomaly detection models, they're all returned.
   */
  metricName?: string;
  /**
   * Limits the results to only the anomaly detection models that are associated with the specified
   * metric dimensions. If there are multiple metrics that have these dimensions and have anomaly
   * detection models associated, they're all returned.
   */
  dimensions?: Dimension[];
  /**
   * The anomaly detector types to request when using DescribeAnomalyDetectorsInput. If empty,
   * defaults to SINGLE_METRIC.
   */
  anomalyDetectorTypes?: AnomalyDetectorType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAnomalyDetectorsInputSchema: Schema<DescribeAnomalyDetectorsInput> =
  s.object<DescribeAnomalyDetectorsInput>(
    {
      anomalyDetectorIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      namespace: s.optional(s.string()),
      metricName: s.optional(s.string()),
      dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
      anomalyDetectorTypes: s.optional(s.array(s.lazy(() => anomalyDetectorTypeSchema))),
      _keysMap: {
        anomalyDetectorIds: "AnomalyDetectorIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        namespace: "Namespace",
        metricName: "MetricName",
        dimensions: "Dimensions",
        anomalyDetectorTypes: "AnomalyDetectorTypes",
      },
    },
    { additionalProperties: s.json() },
  );
