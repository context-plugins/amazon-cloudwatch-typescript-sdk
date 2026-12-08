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
import {
  monitoredRequestCountMetricDataQueriesSchema,
  type MonitoredRequestCountMetricDataQueries,
} from "./monitored-request-count-metric-data-queries.js";

export type RequestBasedServiceLevelIndicatorMetricConfig = {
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
   * Use this structure to define the metric that you want to use as the "total requests" number for
   * a request-based SLO. This result will be divided by the "good request" or "bad request" value
   * defined in MonitoredRequestCountMetric.
   */
  totalRequestCountMetric?: ApplicationSignalsMetricDataQuery[];
  /** Exactly one member is set. */
  monitoredRequestCountMetric?: MonitoredRequestCountMetricDataQueries;
  dependencyConfig?: DependencyConfig;
  metricSource?: MetricSource;
  /** The name of the metric for SLOs on resources other than Application Signals services. */
  metricName?: string;
  compositeSliConfig?: CompositeSliConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestBasedServiceLevelIndicatorMetricConfigSchema: Schema<RequestBasedServiceLevelIndicatorMetricConfig> =
  s.object<RequestBasedServiceLevelIndicatorMetricConfig>(
    {
      keyAttributes: s.optional(s.record(s.string(), s.string())),
      operationName: s.optional(s.string()),
      metricType: s.optional(s.lazy(() => metricTypeVariantApdjyhSchema)),
      totalRequestCountMetric: s.optional(s.array(s.lazy(() => applicationSignalsMetricDataQuerySchema))),
      monitoredRequestCountMetric: s.optional(s.lazy(() => monitoredRequestCountMetricDataQueriesSchema)),
      dependencyConfig: s.optional(s.lazy(() => dependencyConfigSchema)),
      metricSource: s.optional(s.lazy(() => metricSourceSchema)),
      metricName: s.optional(s.string()),
      compositeSliConfig: s.optional(s.lazy(() => compositeSliConfigSchema)),
      _keysMap: {
        keyAttributes: "KeyAttributes",
        operationName: "OperationName",
        metricType: "MetricType",
        totalRequestCountMetric: "TotalRequestCountMetric",
        monitoredRequestCountMetric: "MonitoredRequestCountMetric",
        dependencyConfig: "DependencyConfig",
        metricSource: "MetricSource",
        metricName: "MetricName",
        compositeSliConfig: "CompositeSliConfig",
      },
    },
    { additionalProperties: s.json() },
  );
