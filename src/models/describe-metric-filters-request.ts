import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeMetricFiltersRequest = {
  /** The name of the log group. */
  logGroupName?: string;
  /**
   * The prefix to match. CloudWatch Logs uses the value that you set here only if you also include
   * the logGroupName parameter in your request.
   */
  filterNamePrefix?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items returned. If you don't specify a value, the default is up to 50
   * items.
   */
  limit?: number;
  /**
   * Filters results to include only those with the specified metric name. If you include this
   * parameter in your request, you must also include the metricNamespace parameter.
   */
  metricName?: string;
  /**
   * Filters results to include only those in the specified namespace. If you include this parameter
   * in your request, you must also include the metricName parameter.
   */
  metricNamespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetricFiltersRequestSchema: Schema<DescribeMetricFiltersRequest> =
  s.object<DescribeMetricFiltersRequest>(
    {
      logGroupName: s.optional(s.string()),
      filterNamePrefix: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      metricName: s.optional(s.string()),
      metricNamespace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
