import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledQuerySummarySchema, type ScheduledQuerySummary } from "./scheduled-query-summary.js";

export type ListScheduledQueriesResponse = {
  nextToken?: string;
  /** An array of scheduled query summary information. */
  scheduledQueries?: ScheduledQuerySummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScheduledQueriesResponseSchema: Schema<ListScheduledQueriesResponse> =
  s.object<ListScheduledQueriesResponse>(
    {
      nextToken: s.optional(s.string()),
      scheduledQueries: s.optional(s.array(s.lazy(() => scheduledQuerySummarySchema))),
    },
    { additionalProperties: s.json() },
  );
