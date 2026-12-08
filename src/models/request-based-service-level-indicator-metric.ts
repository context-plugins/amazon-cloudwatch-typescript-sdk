import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationSignalsMetricDataQuerySchema,
  type ApplicationSignalsMetricDataQuery,
} from "./application-signals-metric-data-query.js";
import { compositeSliConfigSchema, type CompositeSliConfig } from "./composite-sli-config.js";
import { dependencyConfigSchema, type DependencyConfig } from "./dependency-config.js";
import { metricSourceSchema, type MetricSource } from "./metric-source.js";
import { metricTypeSchema, type MetricType } from "./metric-type.js";
import {
  monitoredRequestCountMetricDataQueriesSchema,
  type MonitoredRequestCountMetricDataQueries,
} from "./monitored-request-count-metric-data-queries.js";

export type RequestBasedServiceLevelIndicatorMetric = {
  /**
   * This is a string-to-string map that contains information about the type of object that this SLO
   * is related to. It can include the following fields. Type designates the type of object that
   * this SLO is related to. ResourceType specifies the type of the resource. This field is used
   * only when the value of the Type field is Resource or AWS::Resource. Name specifies the name of
   * the object. This is used only if the value of the Type field is Service, RemoteService, or
   * AWS::Service. Identifier identifies the resource objects of this resource. This is used only if
   * the value of the Type field is Resourc
   */
  keyAttributes?: Record<string, string>;
  /**
   * If the SLO monitors a specific operation of the service, this field displays that operation
   * name.
   */
  operationName?: string;
  /**
   * If the SLO monitors either the LATENCY or AVAILABILITY metric that Application Signals
   * collects, this field displays which of those metrics is used.
   */
  metricType?: MetricType;
  /**
   * This structure defines the metric that is used as the "total requests" number for a
   * request-based SLO. The number observed for this metric is divided by the number of "good
   * requests" or "bad requests" that is observed for the metric defined in
   * MonitoredRequestCountMetric.
   */
  totalRequestCountMetric: ApplicationSignalsMetricDataQuery[];
  /** Exactly one member is set. */
  monitoredRequestCountMetric: MonitoredRequestCountMetricDataQueries;
  dependencyConfig?: DependencyConfig;
  metricSource?: MetricSource;
  compositeSliConfig?: CompositeSliConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestBasedServiceLevelIndicatorMetricSchema: Schema<RequestBasedServiceLevelIndicatorMetric> =
  s.object<RequestBasedServiceLevelIndicatorMetric>(
    {
      keyAttributes: s.optional(s.record(s.string(), s.string())),
      operationName: s.optional(s.string()),
      metricType: s.optional(s.lazy(() => metricTypeSchema)),
      totalRequestCountMetric: s.array(s.lazy(() => applicationSignalsMetricDataQuerySchema)),
      monitoredRequestCountMetric: monitoredRequestCountMetricDataQueriesSchema,
      dependencyConfig: s.optional(s.lazy(() => dependencyConfigSchema)),
      metricSource: s.optional(s.lazy(() => metricSourceSchema)),
      compositeSliConfig: s.optional(s.lazy(() => compositeSliConfigSchema)),
      _keysMap: {
        keyAttributes: "KeyAttributes",
        operationName: "OperationName",
        metricType: "MetricType",
        totalRequestCountMetric: "TotalRequestCountMetric",
        monitoredRequestCountMetric: "MonitoredRequestCountMetric",
        dependencyConfig: "DependencyConfig",
        metricSource: "MetricSource",
        compositeSliConfig: "CompositeSliConfig",
      },
    },
    { additionalProperties: s.json() },
  );
