import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupingIdentifierSchema, type GroupingIdentifier } from "./grouping-identifier.js";

export type AggregateLogGroupSummary = {
  /** The number of log groups in this aggregate summary group. */
  logGroupCount?: number;
  /**
   * An array of key-value pairs that identify the data source characteristics used to group the log
   * groups. The size and content of this array depends on the groupBy parameter specified in the
   * request.
   */
  groupingIdentifiers?: GroupingIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateLogGroupSummarySchema: Schema<AggregateLogGroupSummary> =
  s.object<AggregateLogGroupSummary>(
    {
      logGroupCount: s.optional(s.int()),
      groupingIdentifiers: s.optional(s.array(s.lazy(() => groupingIdentifierSchema))),
    },
    { additionalProperties: s.json() },
  );
