import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationSignalsMetricDataQuerySchema,
  type ApplicationSignalsMetricDataQuery,
} from "./application-signals-metric-data-query.js";

/** Exactly one member is set. */
export type MonitoredRequestCountMetricDataQueries = {
  /**
   * If you want to count "good requests" to determine the percentage of successful requests for
   * this request-based SLO, specify the metric to use as "good requests" in this structure.
   */
  goodCountMetric?: ApplicationSignalsMetricDataQuery[];
  /**
   * If you want to count "bad requests" to determine the percentage of successful requests for this
   * request-based SLO, specify the metric to use as "bad requests" in this structure.
   */
  badCountMetric?: ApplicationSignalsMetricDataQuery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitoredRequestCountMetricDataQueriesSchema: Schema<MonitoredRequestCountMetricDataQueries> =
  s.object<MonitoredRequestCountMetricDataQueries>(
    {
      goodCountMetric: s.optional(s.array(s.lazy(() => applicationSignalsMetricDataQuerySchema))),
      badCountMetric: s.optional(s.array(s.lazy(() => applicationSignalsMetricDataQuerySchema))),
      _keysMap: {
        goodCountMetric: "GoodCountMetric",
        badCountMetric: "BadCountMetric",
      },
    },
    { additionalProperties: s.json() },
  );
