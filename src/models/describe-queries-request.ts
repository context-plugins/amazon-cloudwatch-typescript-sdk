import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryLanguageAmazonCloudWatchQueryApiSchema,
  type QueryLanguageAmazonCloudWatchQueryApi,
} from "./query-language-amazon-cloud-watch-query-api.js";
import {
  statusAmazonCloudWatchQueryApiSchema,
  type StatusAmazonCloudWatchQueryApi,
} from "./status-amazon-cloud-watch-query-api.js";

export type DescribeQueriesRequest = {
  /** Limits the returned queries to only those for the specified log group. */
  logGroupName?: string;
  /**
   * Limits the returned queries to only those that have the specified status. Valid values are
   * Cancelled, Complete, Failed, Running, and Scheduled.
   */
  status?: StatusAmazonCloudWatchQueryApi;
  /** Limits the number of returned queries to the specified number. */
  maxResults?: number;
  nextToken?: string;
  /** Limits the returned queries to only the queries that use the specified query language. */
  queryLanguage?: QueryLanguageAmazonCloudWatchQueryApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQueriesRequestSchema: Schema<DescribeQueriesRequest> = s.object<DescribeQueriesRequest>(
  {
    logGroupName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonCloudWatchQueryApiSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    queryLanguage: s.optional(s.lazy(() => queryLanguageAmazonCloudWatchQueryApiSchema)),
  },
  { additionalProperties: s.json() },
);
