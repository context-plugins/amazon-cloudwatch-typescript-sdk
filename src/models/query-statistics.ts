import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryStatistics = {
  /** The number of log events that matched the query string. */
  recordsMatched?: number;
  /** The total number of log events scanned during the query. */
  recordsScanned?: number;
  /**
   * An estimate of the number of log events that were skipped when processing this query, because
   * the query contained an indexed field. Skipping these entries lowers query costs and improves
   * the query performance time. For more information about field indexes, see PutIndexPolicy.
   */
  estimatedRecordsSkipped?: number;
  /** The total number of bytes in the log events scanned during the query. */
  bytesScanned?: number;
  /**
   * An estimate of the number of bytes in the log events that were skipped when processing this
   * query, because the query contained an indexed field. Skipping these entries lowers query costs
   * and improves the query performance time. For more information about field indexes, see
   * PutIndexPolicy.
   */
  estimatedBytesSkipped?: number;
  /** The number of log groups that were scanned by this query. */
  logGroupsScanned?: number;
  /**
   * The number of rows in the final query result set. This value represents the total number of
   * output rows across all pages. For queries that include post-aggregation filters (such as stats
   * count(*) by field | filter count > threshold), this value might be less than recordsMatched. It
   * reflects only the rows that survived all operations in the query.
   */
  resultCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStatisticsSchema: Schema<QueryStatistics> = s.object<QueryStatistics>(
  {
    recordsMatched: s.optional(s.float64()),
    recordsScanned: s.optional(s.float64()),
    estimatedRecordsSkipped: s.optional(s.float64()),
    bytesScanned: s.optional(s.float64()),
    estimatedBytesSkipped: s.optional(s.float64()),
    logGroupsScanned: s.optional(s.float64()),
    resultCount: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
