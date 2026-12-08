import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonOperatorAmazonCloudWatchOperationsApiSchema,
  type ComparisonOperatorAmazonCloudWatchOperationsApi,
} from "./comparison-operator-amazon-cloud-watch-operations-api.js";
import {
  requestBasedServiceLevelIndicatorMetricSchema,
  type RequestBasedServiceLevelIndicatorMetric,
} from "./request-based-service-level-indicator-metric.js";

export type RequestBasedServiceLevelIndicator = {
  requestBasedSliMetric: RequestBasedServiceLevelIndicatorMetric;
  /**
   * This value is the threshold that the observed metric values of the SLI metric are compared to.
   */
  metricThreshold?: number;
  /** The arithmetic operation used when comparing the specified metric to the threshold. */
  comparisonOperator?: ComparisonOperatorAmazonCloudWatchOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestBasedServiceLevelIndicatorSchema: Schema<RequestBasedServiceLevelIndicator> =
  s.object<RequestBasedServiceLevelIndicator>(
    {
      requestBasedSliMetric: requestBasedServiceLevelIndicatorMetricSchema,
      metricThreshold: s.optional(s.float64()),
      comparisonOperator: s.optional(s.lazy(() => comparisonOperatorAmazonCloudWatchOperationsApiSchema)),
      _keysMap: {
        requestBasedSliMetric: "RequestBasedSliMetric",
        metricThreshold: "MetricThreshold",
        comparisonOperator: "ComparisonOperator",
      },
    },
    { additionalProperties: s.json() },
  );
