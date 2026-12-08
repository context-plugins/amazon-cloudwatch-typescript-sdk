import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonOperatorAmazonCloudWatchOperationsApiSchema,
  type ComparisonOperatorAmazonCloudWatchOperationsApi,
} from "./comparison-operator-amazon-cloud-watch-operations-api.js";
import {
  serviceLevelIndicatorMetricSchema,
  type ServiceLevelIndicatorMetric,
} from "./service-level-indicator-metric.js";

export type ServiceLevelIndicator = {
  sliMetric: ServiceLevelIndicatorMetric;
  /** The value that the SLI metric is compared to. */
  metricThreshold: number;
  /** The arithmetic operation used when comparing the specified metric to the threshold. */
  comparisonOperator: ComparisonOperatorAmazonCloudWatchOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelIndicatorSchema: Schema<ServiceLevelIndicator> = s.object<ServiceLevelIndicator>(
  {
    sliMetric: serviceLevelIndicatorMetricSchema,
    metricThreshold: s.float64(),
    comparisonOperator: comparisonOperatorAmazonCloudWatchOperationsApiSchema,
    _keysMap: {
      sliMetric: "SliMetric",
      metricThreshold: "MetricThreshold",
      comparisonOperator: "ComparisonOperator",
    },
  },
  { additionalProperties: s.json() },
);
