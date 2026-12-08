import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryFilterSchema, type QueryFilter } from "./query-filter.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";

export type AppmonitorDataRequest = {
  timeRange: TimeRange;
  /**
   * An array of structures that you can use to filter the results to those that match one or more
   * sets of key-value pairs that you specify.
   */
  filters?: QueryFilter[];
  /** The maximum number of results to return in one operation. */
  maxResults?: number;
  /** Use the token returned by the previous operation to request the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appmonitorDataRequestSchema: Schema<AppmonitorDataRequest> = s.object<AppmonitorDataRequest>(
  {
    timeRange: timeRangeSchema,
    filters: s.optional(s.array(s.lazy(() => queryFilterSchema))),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      timeRange: "TimeRange",
      filters: "Filters",
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
