import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSubscriptionFiltersRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** The prefix to match. If you don't specify a value, no prefix filter is applied. */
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSubscriptionFiltersRequestSchema: Schema<DescribeSubscriptionFiltersRequest> =
  s.object<DescribeSubscriptionFiltersRequest>(
    {
      logGroupName: s.string(),
      filterNamePrefix: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
