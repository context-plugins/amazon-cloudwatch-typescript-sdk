import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricFilterSchema, type MetricFilter } from "./metric-filter.js";

export type DescribeMetricFiltersResponse = {
  /** The metric filters. */
  metricFilters?: MetricFilter[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetricFiltersResponseSchema: Schema<DescribeMetricFiltersResponse> =
  s.object<DescribeMetricFiltersResponse>(
    {
      metricFilters: s.optional(s.array(s.lazy(() => metricFilterSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
