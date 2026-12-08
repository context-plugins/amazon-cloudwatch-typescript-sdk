import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregateLogGroupSummarySchema,
  type AggregateLogGroupSummary,
} from "./aggregate-log-group-summary.js";

export type ListAggregateLogGroupSummariesResponse = {
  /**
   * The list of aggregate log group summaries grouped by the specified data source characteristics.
   */
  aggregateLogGroupSummaries?: AggregateLogGroupSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAggregateLogGroupSummariesResponseSchema: Schema<ListAggregateLogGroupSummariesResponse> =
  s.object<ListAggregateLogGroupSummariesResponse>(
    {
      aggregateLogGroupSummaries: s.optional(s.array(s.lazy(() => aggregateLogGroupSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
