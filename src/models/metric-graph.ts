import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  applicationSignalsMetricDataQuerySchema,
  type ApplicationSignalsMetricDataQuery,
} from "./application-signals-metric-data-query.js";

export type MetricGraph = {
  /**
   * An array of metric data queries that define the metrics to be retrieved and analyzed as part of
   * the audit finding context.
   */
  metricDataQueries?: ApplicationSignalsMetricDataQuery[];
  /**
   * The start time for the metric data included in this graph. When used in a raw HTTP Query API,
   * it is formatted as epoch time in seconds.
   */
  startTime?: string;
  /**
   * The end time for the metric data included in this graph. When used in a raw HTTP Query API, it
   * is formatted as epoch time in seconds.
   */
  endTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricGraphSchema: Schema<MetricGraph> = s.object<MetricGraph>(
  {
    metricDataQueries: s.optional(s.array(s.lazy(() => applicationSignalsMetricDataQuerySchema))),
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
    _keysMap: {
      metricDataQueries: "MetricDataQueries",
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
