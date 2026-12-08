import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionFilterSchema, type DimensionFilter } from "./dimension-filter.js";
import { recentlyActiveSchema, type RecentlyActive } from "./recently-active.js";

export type ListMetricsInput = {
  /**
   * The metric namespace to filter against. Only the namespace that matches exactly will be
   * returned.
   */
  namespace?: string;
  /**
   * The name of the metric to filter against. Only the metrics with names that match exactly will
   * be returned.
   */
  metricName?: string;
  /**
   * The dimensions to filter against. Only the dimension with names that match exactly will be
   * returned. If you specify one dimension name and a metric has that dimension and also other
   * dimensions, it will be returned.
   */
  dimensions?: DimensionFilter[];
  /** The token returned by a previous call to indicate that there is more data available. */
  nextToken?: string;
  /**
   * To filter the results to show only metrics that have had data points published in the past
   * three hours, specify this parameter with a value of PT3H. This is the only valid value for this
   * parameter. The results that are returned are an approximation of the value you specify. There
   * is a low probability that the returned results include metrics with last published data as much
   * as 50 minutes more than the specified time interval.
   */
  recentlyActive?: RecentlyActive;
  /**
   * If you are using this operation in a monitoring account, specify true to include metrics from
   * source accounts in the returned data. The default is false.
   */
  includeLinkedAccounts?: boolean;
  /**
   * When you use this operation in a monitoring account, use this field to return metrics only from
   * one source account. To do so, specify that source account ID in this field, and also specify
   * true for IncludeLinkedAccounts.
   */
  owningAccount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMetricsInputSchema: Schema<ListMetricsInput> = s.object<ListMetricsInput>(
  {
    namespace: s.optional(s.string()),
    metricName: s.optional(s.string()),
    dimensions: s.optional(s.array(s.lazy(() => dimensionFilterSchema))),
    nextToken: s.optional(s.string()),
    recentlyActive: s.optional(s.lazy(() => recentlyActiveSchema)),
    includeLinkedAccounts: s.optional(s.boolean()),
    owningAccount: s.optional(s.string()),
    _keysMap: {
      namespace: "Namespace",
      metricName: "MetricName",
      dimensions: "Dimensions",
      nextToken: "NextToken",
      recentlyActive: "RecentlyActive",
      includeLinkedAccounts: "IncludeLinkedAccounts",
      owningAccount: "OwningAccount",
    },
  },
  { additionalProperties: s.json() },
);
