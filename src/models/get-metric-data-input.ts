import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelOptionsSchema, type LabelOptions } from "./label-options.js";
import { metricDataQuerySchema, type MetricDataQuery } from "./metric-data-query.js";
import {
  scanByGetMetricDataInputSchema,
  type ScanByGetMetricDataInput,
} from "./scan-by-get-metric-data-input.js";

export type GetMetricDataInput = {
  /**
   * The metric queries to be returned. A single GetMetricData call can include as many as 500
   * MetricDataQuery structures. Each of these structures can specify either a metric to retrieve, a
   * Metrics Insights query, or a math expression to perform on retrieved data.
   */
  metricDataQueries: MetricDataQuery[];
  /**
   * The time stamp indicating the earliest data to be returned. The value specified is inclusive;
   * results include data points with the specified time stamp. CloudWatch rounds the specified time
   * stamp as follows: Start time less than 15 days ago - Round down to the nearest whole minute.
   * For example, 12:32:34 is rounded down to 12:32:00. Start time between 15 and 63 days ago -
   * Round down to the nearest 5-minute clock interval. For example, 12:32:34 is rounded down to
   * 12:30:00. Start time greater than 63 days ago - Round down to the nearest 1-hour clock
   * interval. For example, 12:32:34 is rounded down
   */
  startTime: Date;
  /**
   * The time stamp indicating the latest data to be returned. The value specified is exclusive;
   * results include data points up to the specified time stamp. For better performance, specify
   * StartTime and EndTime values that align with the value of the metric's Period and sync up with
   * the beginning and end of an hour. For example, if the Period of a metric is 5 minutes,
   * specifying 12:05 or 12:30 as EndTime can get a faster response from CloudWatch than setting
   * 12:07 or 12:29 as the EndTime.
   */
  endTime: Date;
  /**
   * Include this value, if it was returned by the previous GetMetricData operation, to get the next
   * set of data points.
   */
  nextToken?: string;
  /**
   * The order in which data points should be returned. TimestampDescending returns the newest data
   * first and paginates when the MaxDatapoints limit is reached. TimestampAscending returns the
   * oldest data first and paginates when the MaxDatapoints limit is reached. If you omit this
   * parameter, the default of TimestampDescending is used.
   */
  scanBy?: ScanByGetMetricDataInput;
  /**
   * The maximum number of data points the request should return before paginating. If you omit
   * this, the default of 100,800 is used.
   */
  maxDatapoints?: number;
  labelOptions?: LabelOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricDataInputSchema: Schema<GetMetricDataInput> = s.object<GetMetricDataInput>(
  {
    metricDataQueries: s.array(s.lazy(() => metricDataQuerySchema)),
    startTime: s.dateTime(),
    endTime: s.dateTime(),
    nextToken: s.optional(s.string()),
    scanBy: s.optional(s.lazy(() => scanByGetMetricDataInputSchema)),
    maxDatapoints: s.optional(s.int()),
    labelOptions: s.optional(s.lazy(() => labelOptionsSchema)),
    _keysMap: {
      metricDataQueries: "MetricDataQueries",
      startTime: "StartTime",
      endTime: "EndTime",
      nextToken: "NextToken",
      scanBy: "ScanBy",
      maxDatapoints: "MaxDatapoints",
      labelOptions: "LabelOptions",
    },
  },
  { additionalProperties: s.json() },
);
