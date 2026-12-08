import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonOperatorServiceLevelIndicatorConfigSchema,
  type ComparisonOperatorServiceLevelIndicatorConfig,
} from "./comparison-operator-service-level-indicator-config.js";
import {
  serviceLevelIndicatorMetricConfigSchema,
  type ServiceLevelIndicatorMetricConfig,
} from "./service-level-indicator-metric-config.js";

export type ServiceLevelIndicatorConfig = {
  sliMetricConfig: ServiceLevelIndicatorMetricConfig;
  /**
   * This parameter is used only when a request-based SLO tracks the Latency metric. Specify the
   * threshold value that the observed Latency metric values are to be compared to. This is not
   * required if CreateRecommendedSlo is set to true.
   */
  metricThreshold?: number;
  /**
   * The arithmetic operation to use when comparing the specified metric to the threshold. This is
   * not required if CreateRecommendedSlo is set to true.
   */
  comparisonOperator?: ComparisonOperatorServiceLevelIndicatorConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelIndicatorConfigSchema: Schema<ServiceLevelIndicatorConfig> =
  s.object<ServiceLevelIndicatorConfig>(
    {
      sliMetricConfig: serviceLevelIndicatorMetricConfigSchema,
      metricThreshold: s.optional(s.float64()),
      comparisonOperator: s.optional(s.lazy(() => comparisonOperatorServiceLevelIndicatorConfigSchema)),
      _keysMap: {
        sliMetricConfig: "SliMetricConfig",
        metricThreshold: "MetricThreshold",
        comparisonOperator: "ComparisonOperator",
      },
    },
    { additionalProperties: s.json() },
  );
