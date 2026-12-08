import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationSignalsMetricDataQuerySchema,
  type ApplicationSignalsMetricDataQuery,
} from "./application-signals-metric-data-query.js";
import { compositeSliConfigSchema, type CompositeSliConfig } from "./composite-sli-config.js";
import { dependencyConfigSchema, type DependencyConfig } from "./dependency-config.js";
import { metricSourceSchema, type MetricSource } from "./metric-source.js";
import { metricTypeVariantApdjyhSchema, type MetricTypeVariantApdjyh } from "./metric-type-variant-apdjyh.js";

export type ServiceLevelIndicatorMetricConfig = {
  /**
   * If this SLO is related to a metric collected by Application Signals, you must use this field to
   * specify which service the SLO metric is related to. To do so, you must specify at least the
   * Type, Name, and Environment attributes. This is a string-to-string map. It can include the
   * following fields. Type designates the type of object this is. ResourceType specifies the type
   * of the resource. This field is used only when the value of the Type field is Resource or
   * AWS::Resource. Name specifies the name of the object. This is used only if the value of the
   * Type field is Service, RemoteService, or AWS::
   */
  keyAttributes?: Record<string, string>;
  /**
   * If the SLO is to monitor a specific operation of the service, use this field to specify the
   * name of that operation.
   */
  operationName?: string;
  /**
   * If the SLO is to monitor either the LATENCY or AVAILABILITY metric that Application Signals
   * collects, use this field to specify which of those metrics is used.
   */
  metricType?: MetricTypeVariantApdjyh;
  /**
   * The name of the CloudWatch metric to use for the SLO, when using a custom metric rather than
   * Application Signals standard metrics.
   */
  metricName?: string;
  /**
   * The statistic to use for comparison to the threshold. It can be any CloudWatch statistic or
   * extended statistic. For more information about statistics, see CloudWatch statistics
   * definitions.
   */
  statistic?: string;
  /**
   * The number of seconds to use as the period for SLO evaluation. Your application's performance
   * is compared to the SLI during each period. For each period, the application is determined to
   * have either achieved or not achieved the necessary performance.
   */
  periodSeconds?: number;
  metricSource?: MetricSource;
  /**
   * If this SLO monitors a CloudWatch metric or the result of a CloudWatch metric math expression,
   * use this structure to specify that metric or expression.
   */
  metricDataQueries?: ApplicationSignalsMetricDataQuery[];
  dependencyConfig?: DependencyConfig;
  compositeSliConfig?: CompositeSliConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLevelIndicatorMetricConfigSchema: Schema<ServiceLevelIndicatorMetricConfig> =
  s.object<ServiceLevelIndicatorMetricConfig>(
    {
      keyAttributes: s.optional(s.record(s.string(), s.string())),
      operationName: s.optional(s.string()),
      metricType: s.optional(s.lazy(() => metricTypeVariantApdjyhSchema)),
      metricName: s.optional(s.string()),
      statistic: s.optional(s.string()),
      periodSeconds: s.optional(s.int()),
      metricSource: s.optional(s.lazy(() => metricSourceSchema)),
      metricDataQueries: s.optional(s.array(s.lazy(() => applicationSignalsMetricDataQuerySchema))),
      dependencyConfig: s.optional(s.lazy(() => dependencyConfigSchema)),
      compositeSliConfig: s.optional(s.lazy(() => compositeSliConfigSchema)),
      _keysMap: {
        keyAttributes: "KeyAttributes",
        operationName: "OperationName",
        metricType: "MetricType",
        metricName: "MetricName",
        statistic: "Statistic",
        periodSeconds: "PeriodSeconds",
        metricSource: "MetricSource",
        metricDataQueries: "MetricDataQueries",
        dependencyConfig: "DependencyConfig",
        compositeSliConfig: "CompositeSliConfig",
      },
    },
    { additionalProperties: s.json() },
  );
