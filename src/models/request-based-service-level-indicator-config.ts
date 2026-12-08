import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonOperatorRequestBasedServiceLevelIndicatorConfigSchema,
  type ComparisonOperatorRequestBasedServiceLevelIndicatorConfig,
} from "./comparison-operator-request-based-service-level-indicator-config.js";
import {
  requestBasedServiceLevelIndicatorMetricConfigSchema,
  type RequestBasedServiceLevelIndicatorMetricConfig,
} from "./request-based-service-level-indicator-metric-config.js";

export type RequestBasedServiceLevelIndicatorConfig = {
  requestBasedSliMetricConfig: RequestBasedServiceLevelIndicatorMetricConfig;
  /**
   * The value that the SLI metric is compared to. This parameter is required if this SLO is
   * tracking the Latency metric.
   */
  metricThreshold?: number;
  /**
   * The arithmetic operation to use when comparing the specified metric to the threshold. This
   * parameter is required if this SLO is tracking the Latency metric.
   */
  comparisonOperator?: ComparisonOperatorRequestBasedServiceLevelIndicatorConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestBasedServiceLevelIndicatorConfigSchema: Schema<RequestBasedServiceLevelIndicatorConfig> =
  s.object<RequestBasedServiceLevelIndicatorConfig>(
    {
      requestBasedSliMetricConfig: requestBasedServiceLevelIndicatorMetricConfigSchema,
      metricThreshold: s.optional(s.float64()),
      comparisonOperator: s.optional(
        s.lazy(() => comparisonOperatorRequestBasedServiceLevelIndicatorConfigSchema),
      ),
      _keysMap: {
        requestBasedSliMetricConfig: "RequestBasedSliMetricConfig",
        metricThreshold: "MetricThreshold",
        comparisonOperator: "ComparisonOperator",
      },
    },
    { additionalProperties: s.json() },
  );
